namespace RecipeNest.Api.Models
{
    public class Bookmark
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public int RecipeId { get; set; }

        // Navigation properties
        public User User { get; set; } = null!;
        public Recipe Recipe { get; set; } = null!;
    }
}
