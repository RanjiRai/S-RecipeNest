using System.Collections.Generic;

namespace RecipeNest.Api.DTOs
{
    public class CreateChefProfileDto
    {
        public string Specialty { get; set; } = string.Empty;
        public string Bio { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string? ProfileImage { get; set; }
        
        public List<CreateSocialLinkDto> SocialLinks { get; set; } = new();
    }

    public class UpdateChefProfileDto
    {
        public string Specialty { get; set; } = string.Empty;
        public string Bio { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string? ProfileImage { get; set; }
        
        public List<CreateSocialLinkDto> SocialLinks { get; set; } = new();
    }

    public class ChefProfileResponseDto
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Specialty { get; set; } = string.Empty;
        public string Bio { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string? ProfileImage { get; set; }
        public decimal Rating { get; set; }
        public int Followers { get; set; }
        public int RecipeCount { get; set; }
        public string ApprovalStatus { get; set; } = string.Empty;
        
        public List<SocialLinkDto> SocialLinks { get; set; } = new();
    }

    public class CreateSocialLinkDto
    {
        public string Platform { get; set; } = string.Empty;
        public string Url { get; set; } = string.Empty;
    }

    public class SocialLinkDto
    {
        public int Id { get; set; }
        public string Platform { get; set; } = string.Empty;
        public string Url { get; set; } = string.Empty;
    }
}
