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
    public class ChefsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChefsController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("admin/all")]
        public async Task<IActionResult> GetAllAdmin()
        {
            var chefs = await _context.ChefProfiles
                .Include(c => c.User)
                .Include(c => c.SocialLinks)
                .Include(c => c.Recipes)
                .Select(c => new ChefProfileResponseDto
                {
                    Id = c.Id,
                    UserId = c.UserId,
                    Name = c.User.FullName,
                    Email = c.User.Email, // Add Email to DTO if possible
                    Specialty = c.Specialty,
                    Bio = c.Bio,
                    Location = c.Location,
                    ProfileImage = c.ProfileImage,
                    Rating = c.Rating,
                    Followers = c.Followers,
                    RecipeCount = c.Recipes.Count,
                    ApprovalStatus = c.ApprovalStatus,
                    SocialLinks = c.SocialLinks.Select(s => new SocialLinkDto { Id = s.Id, Platform = s.Platform, Url = s.Url }).ToList()
                }).ToListAsync();

            return Ok(chefs);
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var chefs = await _context.ChefProfiles
                .Include(c => c.User)
                .Include(c => c.SocialLinks)
                .Include(c => c.Recipes)
                .Select(c => new ChefProfileResponseDto
                {
                    Id = c.Id,
                    UserId = c.UserId,
                    Name = c.User.FullName,
                    Specialty = c.Specialty,
                    Bio = c.Bio,
                    Location = c.Location,
                    ProfileImage = c.ProfileImage,
                    Rating = c.Rating,
                    Followers = c.Followers,
                    RecipeCount = c.Recipes.Count,
                    ApprovalStatus = c.ApprovalStatus,
                    SocialLinks = c.SocialLinks.Select(s => new SocialLinkDto { Id = s.Id, Platform = s.Platform, Url = s.Url }).ToList()
                }).ToListAsync();

            return Ok(chefs);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var c = await _context.ChefProfiles
                .Include(cp => cp.User)
                .Include(cp => cp.SocialLinks)
                .Include(cp => cp.Recipes)
                .FirstOrDefaultAsync(cp => cp.Id == id);

            if (c == null) return NotFound();

            var dto = new ChefProfileResponseDto
            {
                Id = c.Id,
                UserId = c.UserId,
                Name = c.User.FullName,
                Specialty = c.Specialty,
                Bio = c.Bio,
                Location = c.Location,
                ProfileImage = c.ProfileImage,
                Rating = c.Rating,
                Followers = c.Followers,
                RecipeCount = c.Recipes.Count,
                ApprovalStatus = c.ApprovalStatus,
                SocialLinks = c.SocialLinks.Select(s => new SocialLinkDto { Id = s.Id, Platform = s.Platform, Url = s.Url }).ToList()
            };

            return Ok(dto);
        }

        [Authorize(Roles = "Chef")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateChefProfileDto dto)
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            if (await _context.ChefProfiles.AnyAsync(c => c.UserId == userId))
            {
                return BadRequest("Chef profile already exists for this user.");
            }

            var chef = new ChefProfile
            {
                UserId = userId,
                Specialty = dto.Specialty,
                Bio = dto.Bio,
                Location = dto.Location,
                ProfileImage = dto.ProfileImage,
                SocialLinks = dto.SocialLinks.Select(s => new SocialLink { Platform = s.Platform, Url = s.Url }).ToList()
            };

            _context.ChefProfiles.Add(chef);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = chef.Id }, chef);
        }

        [Authorize(Roles = "Chef,Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateChefProfileDto dto)
        {
            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            var userRole = User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Unauthorized();

            var chef = await _context.ChefProfiles
                .Include(c => c.SocialLinks)
                .FirstOrDefaultAsync(c => c.Id == id);

            if (chef == null) return NotFound();

            if (userRole != "Admin" && chef.UserId != userId)
            {
                return Forbid();
            }

            chef.Specialty = dto.Specialty;
            chef.Bio = dto.Bio;
            chef.Location = dto.Location;
            chef.ProfileImage = dto.ProfileImage;

            _context.SocialLinks.RemoveRange(chef.SocialLinks);
            chef.SocialLinks = dto.SocialLinks.Select(s => new SocialLink { Platform = s.Platform, Url = s.Url }).ToList();

            await _context.SaveChangesAsync();
            return NoContent();
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/approve")]
        public async Task<IActionResult> Approve(int id)
        {
            var chef = await _context.ChefProfiles.FindAsync(id);
            if (chef == null) return NotFound();

            chef.ApprovalStatus = "Approved";
            await _context.SaveChangesAsync();
            return Ok(new { message = "Chef approved successfully." });
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/reject")]
        public async Task<IActionResult> Reject(int id)
        {
            var chef = await _context.ChefProfiles.FindAsync(id);
            if (chef == null) return NotFound();

            chef.ApprovalStatus = "Rejected";
            await _context.SaveChangesAsync();
            return Ok(new { message = "Chef rejected successfully." });
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var chef = await _context.ChefProfiles.FindAsync(id);
            if (chef == null) return NotFound();

            _context.ChefProfiles.Remove(chef);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
