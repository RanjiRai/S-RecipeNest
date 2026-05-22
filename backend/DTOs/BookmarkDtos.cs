using System;

namespace RecipeNest.Api.DTOs
{
    public class CreateBookmarkDto
    {
        public int RecipeId { get; set; }
    }

    public class BookmarkResponseDto
    {
        public int Id { get; set; }
        public int RecipeId { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string? ImageUrl { get; set; }
        public string ChefName { get; set; } = string.Empty;
        public string CategoryName { get; set; } = string.Empty;
        public string CookTime { get; set; } = string.Empty;
        public decimal Rating { get; set; }
        public decimal Price { get; set; }
    }
}
