using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace RecipeNest.Api.Models
{
    public class ChefProfile
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string Specialty { get; set; } = string.Empty;
        public string Bio { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        [Column(TypeName = "text")]
        public string? ProfileImage { get; set; }
        public decimal Rating { get; set; }
        public int Followers { get; set; }
        public string ApprovalStatus { get; set; } = "Pending"; // Pending, Approved, Rejected

        // Navigation properties
        public User User { get; set; } = null!;
        public List<Recipe> Recipes { get; set; } = new();
        public List<SocialLink> SocialLinks { get; set; } = new();
    }
}
