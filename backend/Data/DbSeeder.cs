using System;
using System.Linq;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using RecipeNest.Api.Models;
using RecipeNest.Api.Services;

namespace RecipeNest.Api.Data
{
    public static class DbSeeder
    {
        public static void Seed(AppDbContext context, IAuthService authService)
        {
            context.Database.Migrate();

            // Check if seeding is needed
            if (!context.Users.Any())
            {
                // 1. Admin Account
                var admin = new User
                {
                    FullName = "Admin User",
                    Email = "admin@recipenest.com",
                    PasswordHash = authService.HashPassword("admin123"),
                    Role = "Admin"
                };

                // 2. Normal User Account
                var user = new User
                {
                    FullName = "Normal User",
                    Email = "user@recipenest.com",
                    PasswordHash = authService.HashPassword("user123"),
                    Role = "User"
                };

                // 3. Chef Account
                var chefUser = new User
                {
                    FullName = "Professional Chef",
                    Email = "chef@recipenest.com",
                    PasswordHash = authService.HashPassword("chef123"),
                    Role = "Chef"
                };

                context.Users.AddRange(admin, user, chefUser);
                context.SaveChanges();

                // 4. Chef Profile
                var chefProfile = new ChefProfile
                {
                    UserId = chefUser.Id,
                    Specialty = "Italian Cuisine",
                    Bio = "Professional chef specialising in homemade pasta and traditional Italian dishes.",
                    Location = "Kathmandu, Nepal",
                    Rating = 4.8m,
                    Followers = 120,
                    ApprovalStatus = "Approved",
                    ProfileImage = "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400"
                };

                context.ChefProfiles.Add(chefProfile);
                context.SaveChanges();

                // 5. Category
                var category = new Category
                {
                    Name = "Italian",
                    Description = "Classic Italian recipes including pasta, pizza and risotto.",
                    ImageUrl = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
                };

                context.Categories.Add(category);
                context.SaveChanges();

                // 6. Recipe
                var recipe = new Recipe
                {
                    Title = "Classic Spaghetti Carbonara",
                    Description = "A creamy Italian pasta recipe made with eggs, cheese and pepper.",
                    CookTime = "30 mins",
                    Servings = 2,
                    Difficulty = "Easy",
                    Price = 5m,
                    Rating = 4.7m,
                    Status = "Published",
                    ImageUrl = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",
                    CategoryId = category.Id,
                    ChefProfileId = chefProfile.Id
                };

                context.Recipes.Add(recipe);
                context.SaveChanges();

                // 7. Ingredient
                var ingredient = new Ingredient
                {
                    RecipeId = recipe.Id,
                    Name = "Spaghetti",
                    Quantity = "200g"
                };

                context.Ingredients.Add(ingredient);

                // 8. Cooking Step
                var cookingStep = new CookingStep
                {
                    RecipeId = recipe.Id,
                    StepNumber = 1,
                    Instruction = "Boil spaghetti until al dente, then mix with egg, cheese and pepper sauce."
                };

                context.CookingSteps.Add(cookingStep);

                // 9. Review
                var review = new Review
                {
                    RecipeId = recipe.Id,
                    UserId = user.Id,
                    Rating = 5,
                    Comment = "Amazing recipe and easy to follow."
                };

                context.Reviews.Add(review);

                // 10. Bookmark
                var bookmark = new Bookmark
                {
                    UserId = user.Id,
                    RecipeId = recipe.Id
                };

                context.Bookmarks.Add(bookmark);

                // 11. Social Link
                var socialLink = new SocialLink
                {
                    ChefProfileId = chefProfile.Id,
                    Platform = "Instagram",
                    Url = "https://instagram.com/chef"
                };

                context.SocialLinks.Add(socialLink);
                context.SaveChanges();
            }

            // 12. Repair: Ensure all Chef users have a ChefProfile (Always runs)
            var chefUsersWithoutProfiles = context.Users
                .Where(u => u.Role == "Chef" && !context.ChefProfiles.Any(c => c.UserId == u.Id))
                .ToList();

            foreach (var chef in chefUsersWithoutProfiles)
            {
                context.ChefProfiles.Add(new ChefProfile
                {
                    UserId = chef.Id,
                    Specialty = "Not specified",
                    Bio = "",
                    Location = "Kathmandu, Nepal",
                    Rating = 0,
                    Followers = 0,
                    ApprovalStatus = "Pending"
                });
            }

            context.SaveChanges();
        }
    }
}

