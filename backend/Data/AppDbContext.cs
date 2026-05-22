using Microsoft.EntityFrameworkCore;
using RecipeNest.Api.Models;

namespace RecipeNest.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; } = null!;
        public DbSet<ChefProfile> ChefProfiles { get; set; } = null!;
        public DbSet<Recipe> Recipes { get; set; } = null!;
        public DbSet<Category> Categories { get; set; } = null!;
        public DbSet<Ingredient> Ingredients { get; set; } = null!;
        public DbSet<CookingStep> CookingSteps { get; set; } = null!;
        public DbSet<Review> Reviews { get; set; } = null!;
        public DbSet<Bookmark> Bookmarks { get; set; } = null!;
        public DbSet<SocialLink> SocialLinks { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User -> ChefProfile (One-to-One)
            modelBuilder.Entity<User>()
                .HasOne(u => u.ChefProfile)
                .WithOne(c => c.User)
                .HasForeignKey<ChefProfile>(c => c.UserId);

            // ChefProfile -> Recipes (One-to-Many)
            modelBuilder.Entity<ChefProfile>()
                .HasMany(c => c.Recipes)
                .WithOne(r => r.ChefProfile)
                .HasForeignKey(r => r.ChefProfileId);

            // Category -> Recipes (One-to-Many)
            modelBuilder.Entity<Category>()
                .HasMany(c => c.Recipes)
                .WithOne(r => r.Category)
                .HasForeignKey(r => r.CategoryId);

            // Recipe -> Ingredients (One-to-Many)
            modelBuilder.Entity<Recipe>()
                .HasMany(r => r.Ingredients)
                .WithOne(i => i.Recipe)
                .HasForeignKey(i => i.RecipeId);

            // Recipe -> CookingSteps (One-to-Many)
            modelBuilder.Entity<Recipe>()
                .HasMany(r => r.CookingSteps)
                .WithOne(c => c.Recipe)
                .HasForeignKey(c => c.RecipeId);

            // Recipe -> Reviews (One-to-Many)
            modelBuilder.Entity<Recipe>()
                .HasMany(r => r.Reviews)
                .WithOne(rev => rev.Recipe)
                .HasForeignKey(rev => rev.RecipeId);

            // User -> Reviews (One-to-Many)
            modelBuilder.Entity<User>()
                .HasMany(u => u.Reviews)
                .WithOne(rev => rev.User)
                .HasForeignKey(rev => rev.UserId);

            // User -> Bookmarks (One-to-Many)
            modelBuilder.Entity<User>()
                .HasMany(u => u.Bookmarks)
                .WithOne(b => b.User)
                .HasForeignKey(b => b.UserId);

            // Recipe -> Bookmarks (One-to-Many)
            modelBuilder.Entity<Recipe>()
                .HasMany(r => r.Bookmarks)
                .WithOne(b => b.Recipe)
                .HasForeignKey(b => b.RecipeId);

            // ChefProfile -> SocialLinks (One-to-Many)
            modelBuilder.Entity<ChefProfile>()
                .HasMany(c => c.SocialLinks)
                .WithOne(s => s.ChefProfile)
                .HasForeignKey(s => s.ChefProfileId);
        }
    }
}
