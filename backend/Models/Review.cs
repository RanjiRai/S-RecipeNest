using System;

namespace RecipeNest.Api.Models
{
    public class Review
    {
        public int Id { get; set; }
        public int RecipeId { get; set; }
        public int UserId { get; set; }
        public int Rating { get; set; }
        public string Comment { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public Recipe Recipe { get; set; } = null!;
        public User User { get; set; } = null!;
    }
}
