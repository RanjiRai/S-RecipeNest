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
    public class ReviewsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReviewsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("recipe/{recipeId}")]
        public async Task<IActionResult> GetByRecipe(int recipeId)
        {
            var reviews = await _context.Reviews
                .Include(r => r.User)
                .Where(r => r.RecipeId == recipeId)
                .Select(r => new ReviewResponseDto
                {
                    Id = r.Id,
                    RecipeId = r.RecipeId,
                    UserId = r.UserId,
                    UserName = r.User.FullName,
                    Rating = r.Rating,
                    Comment = r.Comment,
                    CreatedAt = r.CreatedAt
                }).ToListAsync();

            return Ok(reviews);
        }

        [Authorize]
        [HttpPost("recipe/{recipeId}")]
        public async Task<IActionResult> Create(int recipeId, [FromBody] CreateReviewDto dto)
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            if (!await _context.Recipes.AnyAsync(r => r.Id == recipeId)) return NotFound("Recipe not found");

            var review = new Review
            {
                RecipeId = recipeId,
                UserId = userId,
                Rating = dto.Rating,
                Comment = dto.Comment
            };

            _context.Reviews.Add(review);
            await _context.SaveChangesAsync();

            return Ok(review);
        }

        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            var userRole = User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            var review = await _context.Reviews.FindAsync(id);
            if (review == null) return NotFound();

            if (userRole != "Admin" && review.UserId != userId)
            {
                return Forbid();
            }

            _context.Reviews.Remove(review);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
