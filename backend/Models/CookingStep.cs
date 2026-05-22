namespace RecipeNest.Api.Models
{
    public class CookingStep
    {
        public int Id { get; set; }
        public int RecipeId { get; set; }
        public int StepNumber { get; set; }
        public string Instruction { get; set; } = string.Empty;

        // Navigation property
        public Recipe Recipe { get; set; } = null!;
    }
}
