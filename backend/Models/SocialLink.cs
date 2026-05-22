namespace RecipeNest.Api.Models
{
    public class SocialLink
    {
        public int Id { get; set; }
        public int ChefProfileId { get; set; }
        public string Platform { get; set; } = string.Empty;
        public string Url { get; set; } = string.Empty;

        // Navigation property
        public ChefProfile ChefProfile { get; set; } = null!;
    }
}
