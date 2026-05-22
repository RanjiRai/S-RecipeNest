using System;
using System.Collections.Generic;

namespace RecipeNest.Api.DTOs
{
    public class CreateRecipeDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int CategoryId { get; set; }
        public string? ImageUrl { get; set; }
        public string CookTime { get; set; } = string.Empty;
        public int Servings { get; set; }
        public string Difficulty { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public string Status { get; set; } = "published";
        
        public List<CreateIngredientDto> Ingredients { get; set; } = new();
        public List<CreateCookingStepDto> CookingSteps { get; set; } = new();
    }

    public class UpdateRecipeDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int CategoryId { get; set; }
        public string? ImageUrl { get; set; }
        public string CookTime { get; set; } = string.Empty;
        public int Servings { get; set; }
        public string Difficulty { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public string Status { get; set; } = "published";
        
        public List<CreateIngredientDto> Ingredients { get; set; } = new();
        public List<CreateCookingStepDto> CookingSteps { get; set; } = new();
    }

    public class RecipeResponseDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int CategoryId { get; set; }
        public string CategoryName { get; set; } = string.Empty;
        public int ChefProfileId { get; set; }
        public string ChefName { get; set; } = string.Empty;
        public string ChefSpecialty { get; set; } = string.Empty;
        public string? ChefImage { get; set; }
        public string? ImageUrl { get; set; }
        public string CookTime { get; set; } = string.Empty;
        public int Servings { get; set; }
        public string Difficulty { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public decimal Rating { get; set; }
        public string Status { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        
        public List<IngredientDto> Ingredients { get; set; } = new();
        public List<CookingStepDto> CookingSteps { get; set; } = new();
    }

    public class CreateIngredientDto
    {
        public string Name { get; set; } = string.Empty;
        public string Quantity { get; set; } = string.Empty;
    }

    public class IngredientDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Quantity { get; set; } = string.Empty;
    }

    public class CreateCookingStepDto
    {
        public int StepNumber { get; set; }
        public string Instruction { get; set; } = string.Empty;
    }

    public class CookingStepDto
    {
        public int Id { get; set; }
        public int StepNumber { get; set; }
        public string Instruction { get; set; } = string.Empty;
    }
}
