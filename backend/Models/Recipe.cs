using System;
using System.Collections.Generic;

namespace RecipeNest.Api.Models
{
    public class Recipe
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int CategoryId { get; set; }
        public int ChefProfileId { get; set; }
        public string? ImageUrl { get; set; }
        public string CookTime { get; set; } = string.Empty;
        public int Servings { get; set; }
        public string Difficulty { get; set; } = string.Empty; // Easy, Medium, Hard
        public decimal Price { get; set; }
        public decimal Rating { get; set; }
        public string Status { get; set; } = "Pending"; // Pending, Published, Rejected, Draft
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public Category Category { get; set; } = null!;
        public ChefProfile ChefProfile { get; set; } = null!;
        public List<Ingredient> Ingredients { get; set; } = new();
        public List<CookingStep> CookingSteps { get; set; } = new();
        public List<Review> Reviews { get; set; } = new();
        public List<Bookmark> Bookmarks { get; set; } = new();
    }
}
