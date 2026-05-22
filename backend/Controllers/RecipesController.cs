using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RecipeNest.Api.Data;
using RecipeNest.Api.DTOs;
using RecipeNest.Api.Models;

namespace RecipeNest.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RecipesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RecipesController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("admin/all")]
        public async Task<IActionResult> GetAllAdmin(string? search)
        {
            var query = _context.Recipes
                .Include(r => r.Category)
                .Include(r => r.ChefProfile)
                    .ThenInclude(cp => cp.User)
                .AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                var lowerSearch = search.ToLower();
                query = query.Where(r => r.Title.ToLower().Contains(lowerSearch) || 
                                       r.ChefProfile.User.FullName.ToLower().Contains(lowerSearch));
            }

            var recipes = await query.Select(r => new RecipeResponseDto
            {
                Id = r.Id,
                Title = r.Title,
                Description = r.Description,
                CategoryId = r.CategoryId,
                CategoryName = r.Category.Name,
                ChefProfileId = r.ChefProfileId,
                ChefName = r.ChefProfile.User.FullName,
                ChefSpecialty = r.ChefProfile.Specialty,
                ChefImage = r.ChefProfile.ProfileImage,
                ImageUrl = r.ImageUrl,
                CookTime = r.CookTime,
                Servings = r.Servings,
                Difficulty = r.Difficulty,
                Price = r.Price,
                Rating = r.Rating,
                Status = r.Status,
                CreatedAt = r.CreatedAt
            }).ToListAsync();

            return Ok(recipes);
        }

        [HttpGet]
        public async Task<IActionResult> GetAll(string? search, string? sort, string? category, string? chef)
        {
            var query = _context.Recipes
                .Include(r => r.Category)
                .Include(r => r.ChefProfile)
                .Include(r => r.Ingredients)
                .Include(r => r.CookingSteps)
                .AsQueryable();

            var userRole = User?.Identity?.IsAuthenticated == true 
                ? User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value 
                : null;

            if (userRole != "Admin")
            {
                query = query.Where(r => r.Status == "Published");
            }

            if (!string.IsNullOrEmpty(search))
            {
                var lowerSearch = search.ToLower();
                query = query.Where(r => r.Title.ToLower().Contains(lowerSearch) || 
                                       r.ChefProfile.User.FullName.ToLower().Contains(lowerSearch) ||
                                       r.Category.Name.ToLower().Contains(lowerSearch));
            }

            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(r => r.Category.Name.ToLower() == category.ToLower());
            }

            if (!string.IsNullOrEmpty(chef))
            {
                query = query.Where(r => r.ChefProfile.User.FullName.ToLower() == chef.ToLower());
            }

            query = sort?.ToLower() switch
            {
                "newest" => query.OrderByDescending(r => r.CreatedAt),
                "popular" => query.OrderByDescending(r => r.Rating),
                "price-low" => query.OrderBy(r => r.Price),
                "price-high" => query.OrderByDescending(r => r.Price),
                _ => query.OrderByDescending(r => r.CreatedAt)
            };

            var recipes = await query.Select(r => new RecipeResponseDto
            {
                Id = r.Id,
                Title = r.Title,
                Description = r.Description,
                CategoryId = r.CategoryId,
                CategoryName = r.Category.Name,
                ChefProfileId = r.ChefProfileId,
                ChefName = r.ChefProfile.User.FullName,
                ChefSpecialty = r.ChefProfile.Specialty,
                ChefImage = r.ChefProfile.ProfileImage,
                ImageUrl = r.ImageUrl,
                CookTime = r.CookTime,
                Servings = r.Servings,
                Difficulty = r.Difficulty,
                Price = r.Price,
                Rating = r.Rating,
                Status = r.Status,
                CreatedAt = r.CreatedAt,
                Ingredients = r.Ingredients.Select(i => new IngredientDto { Id = i.Id, Name = i.Name, Quantity = i.Quantity }).ToList(),
                CookingSteps = r.CookingSteps.Select(c => new CookingStepDto { Id = c.Id, StepNumber = c.StepNumber, Instruction = c.Instruction }).ToList()
            }).ToListAsync();

            return Ok(recipes);
        }

        [Authorize(Roles = "Chef,Admin")]
        [HttpGet("my-recipes")]
        public async Task<IActionResult> GetMyRecipes()
        {
            var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrEmpty(userIdClaim))
            {
                return Unauthorized(new { message = "User not authenticated." });
            }

            var userId = int.Parse(userIdClaim);
            Console.WriteLine("JWT User Id: " + userId);

            var chefProfile = await _context.ChefProfiles
                .Include(c => c.User)
                .FirstOrDefaultAsync(c => c.UserId == userId);

            Console.WriteLine("ChefProfile Id: " + chefProfile?.Id);

            if (chefProfile == null)
            {
                return BadRequest(new { message = "Chef profile not found for this user." });
            }

            var recipes = await _context.Recipes
                .Where(r => r.ChefProfileId == chefProfile.Id)
                .Include(r => r.Category)
                .Select(r => new RecipeResponseDto
                {
                    Id = r.Id,
                    Title = r.Title,
                    Description = r.Description,
                    ImageUrl = r.ImageUrl,
                    CookTime = r.CookTime,
                    Servings = r.Servings,
                    Difficulty = r.Difficulty,
                    Price = r.Price,
                    Rating = r.Rating,
                    Status = r.Status,
                    CreatedAt = r.CreatedAt,
                    CategoryId = r.CategoryId,
                    CategoryName = r.Category != null ? r.Category.Name : "Uncategorized",
                    ChefProfileId = r.ChefProfileId,
                    ChefName = chefProfile.User != null ? chefProfile.User.FullName : "Chef"
                })
                .ToListAsync();

            Console.WriteLine("Recipe Count: " + recipes.Count);

            return Ok(recipes);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var recipe = await _context.Recipes
                .Include(r => r.Category)
                .Include(r => r.ChefProfile)
                    .ThenInclude(c => c.User)
                .Include(r => r.Ingredients)
                .Include(r => r.CookingSteps)
                .FirstOrDefaultAsync(r => r.Id == id);

            if (recipe == null) return NotFound();

            var dto = new RecipeResponseDto
            {
                Id = recipe.Id,
                Title = recipe.Title,
                Description = recipe.Description,
                CategoryId = recipe.CategoryId,
                CategoryName = recipe.Category.Name,
                ChefProfileId = recipe.ChefProfileId,
                ChefName = recipe.ChefProfile.User.FullName,
                ChefSpecialty = recipe.ChefProfile.Specialty,
                ChefImage = recipe.ChefProfile.ProfileImage,
                ImageUrl = recipe.ImageUrl,
                CookTime = recipe.CookTime,
                Servings = recipe.Servings,
                Difficulty = recipe.Difficulty,
                Price = recipe.Price,
                Rating = recipe.Rating,
                Status = recipe.Status,
                CreatedAt = recipe.CreatedAt,
                Ingredients = recipe.Ingredients.Select(i => new IngredientDto { Id = i.Id, Name = i.Name, Quantity = i.Quantity }).ToList(),
                CookingSteps = recipe.CookingSteps.Select(c => new CookingStepDto { Id = c.Id, StepNumber = c.StepNumber, Instruction = c.Instruction }).ToList()
            };

            return Ok(dto);
        }

        [Authorize(Roles = "Chef,Admin")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateRecipeDto dto)
        {
            var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim)) return Unauthorized();

            var userId = int.Parse(userIdClaim);

            var chefProfile = await _context.ChefProfiles
                .FirstOrDefaultAsync(c => c.UserId == userId);

            if (chefProfile == null)
            {
                return BadRequest(new { message = "Chef profile not found." });
            }

            var recipe = new Recipe
            {
                Title = dto.Title,
                Description = dto.Description,
                CategoryId = dto.CategoryId,
                ChefProfileId = chefProfile.Id,
                ImageUrl = dto.ImageUrl,
                CookTime = dto.CookTime,
                Servings = dto.Servings,
                Difficulty = dto.Difficulty,
                Price = dto.Price,
                Rating = 0,
                Status = "Pending",
                CreatedAt = DateTime.UtcNow,
                Ingredients = dto.Ingredients.Select(i => new Ingredient { Name = i.Name, Quantity = i.Quantity }).ToList(),
                CookingSteps = dto.CookingSteps.Select(c => new CookingStep { StepNumber = c.StepNumber, Instruction = c.Instruction }).ToList()
            };

            _context.Recipes.Add(recipe);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Recipe submitted for approval.",
                recipeId = recipe.Id,
                status = recipe.Status
            });
        }

        [Authorize(Roles = "Chef,Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateRecipeDto dto)
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            var userRole = User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value;

            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            var recipe = await _context.Recipes
                .Include(r => r.ChefProfile)
                .Include(r => r.Ingredients)
                .Include(r => r.CookingSteps)
                .FirstOrDefaultAsync(r => r.Id == id);

            if (recipe == null) return NotFound();

            if (userRole != "Admin" && recipe.ChefProfile.UserId != userId)
            {
                return Forbid();
            }

            recipe.Title = dto.Title;
            recipe.Description = dto.Description;
            recipe.CategoryId = dto.CategoryId;
            recipe.ImageUrl = dto.ImageUrl;
            recipe.CookTime = dto.CookTime;
            recipe.Servings = dto.Servings;
            recipe.Difficulty = dto.Difficulty;
            recipe.Price = dto.Price;
            recipe.Status = dto.Status;

            _context.Ingredients.RemoveRange(recipe.Ingredients);
            _context.CookingSteps.RemoveRange(recipe.CookingSteps);

            recipe.Ingredients = dto.Ingredients.Select(i => new Ingredient { Name = i.Name, Quantity = i.Quantity }).ToList();
            recipe.CookingSteps = dto.CookingSteps.Select(c => new CookingStep { StepNumber = c.StepNumber, Instruction = c.Instruction }).ToList();

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Chef,Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            var userRole = User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value;

            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            var recipe = await _context.Recipes
                .Include(r => r.ChefProfile)
                .FirstOrDefaultAsync(r => r.Id == id);

            if (recipe == null) return NotFound();

            if (userRole != "Admin" && recipe.ChefProfile.UserId != userId)
            {
                return Forbid();
            }

            _context.Recipes.Remove(recipe);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/approve")]
        public async Task<IActionResult> Approve(int id)
        {
            var recipe = await _context.Recipes.FindAsync(id);
            if (recipe == null) return NotFound();

            recipe.Status = "Published";
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/reject")]
        public async Task<IActionResult> Reject(int id)
        {
            var recipe = await _context.Recipes.FindAsync(id);
            if (recipe == null) return NotFound();

            recipe.Status = "Rejected";
            await _context.SaveChangesAsync();
            return NoContent();
        }


    }
}
