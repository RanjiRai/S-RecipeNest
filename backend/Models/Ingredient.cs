namespace RecipeNest.Api.Models
{
    public class Ingredient
    {
        public int Id { get; set; }
        public int RecipeId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Quantity { get; set; } = string.Empty;

        // Navigation property
        public Recipe Recipe { get; set; } = null!;
    }
}
