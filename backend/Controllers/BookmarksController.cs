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
    [Authorize]
    public class BookmarksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BookmarksController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetUserBookmarks()
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            var bookmarks = await _context.Bookmarks
                .Include(b => b.Recipe)
                    .ThenInclude(r => r.ChefProfile)
                        .ThenInclude(cp => cp.User)
                .Include(b => b.Recipe.Category)
                .Where(b => b.UserId == userId)
                .Select(b => new BookmarkResponseDto
                {
                    Id = b.Id,
                    RecipeId = b.RecipeId,
                    Title = b.Recipe.Title,
                    Description = b.Recipe.Description,
                    ImageUrl = b.Recipe.ImageUrl,
                    ChefName = b.Recipe.ChefProfile.User.FullName,
                    CategoryName = b.Recipe.Category.Name,
                    CookTime = b.Recipe.CookTime,
                    Rating = b.Recipe.Rating,
                    Price = b.Recipe.Price
                }).ToListAsync();

            return Ok(bookmarks);
        }

        [HttpPost]
        public async Task<IActionResult> AddBookmark([FromBody] CreateBookmarkDto dto)
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            if (!await _context.Recipes.AnyAsync(r => r.Id == dto.RecipeId)) 
                return NotFound("Recipe not found");

            if (await _context.Bookmarks.AnyAsync(b => b.UserId == userId && b.RecipeId == dto.RecipeId))
            {
                return BadRequest("Already bookmarked");
            }

            var bookmark = new Bookmark
            {
                UserId = userId,
                RecipeId = dto.RecipeId
            };

            _context.Bookmarks.Add(bookmark);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Recipe saved successfully." });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> RemoveBookmark(int id)
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            var bookmark = await _context.Bookmarks
                .FirstOrDefaultAsync(b => b.Id == id && b.UserId == userId);

            if (bookmark == null) return NotFound();

            _context.Bookmarks.Remove(bookmark);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Bookmark removed successfully." });
        }
    }
}
