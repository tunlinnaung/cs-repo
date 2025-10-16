using Microsoft.EntityFrameworkCore;
using DaiichiLifeAPI.Models;

namespace DaiichiLifeAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Policy> Policies { get; set; }
        public DbSet<Claim> Claims { get; set; }
        public DbSet<Payment> Payments { get; set; }
        public DbSet<ClaimType> ClaimTypes { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure Policy entity
            modelBuilder.Entity<Policy>(entity =>
            {
                entity.HasIndex(e => e.PolicyNumber).IsUnique();
                entity.Property(e => e.Coverage).HasColumnType("decimal(18,2)");
                entity.Property(e => e.Premium).HasColumnType("decimal(18,2)");
            });

            // Configure Claim entity
            modelBuilder.Entity<Claim>(entity =>
            {
                entity.HasIndex(e => e.ClaimNumber).IsUnique();
                entity.Property(e => e.Amount).HasColumnType("decimal(18,2)");
                
                entity.HasOne(e => e.Policy)
                    .WithMany(p => p.Claims)
                    .HasForeignKey(e => e.PolicyId)
                    .OnDelete(DeleteBehavior.Restrict);
                    
                entity.HasOne(e => e.ClaimType)
                    .WithMany()
                    .HasForeignKey(e => e.ClaimTypeId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Configure Payment entity
            modelBuilder.Entity<Payment>(entity =>
            {
                entity.Property(e => e.Amount).HasColumnType("decimal(18,2)");
                
                entity.HasOne(e => e.Policy)
                    .WithMany(p => p.Payments)
                    .HasForeignKey(e => e.PolicyId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Seed ClaimTypes
            modelBuilder.Entity<ClaimType>().HasData(
                new ClaimType { Id = 1, Name = "Medical", Description = "Medical expenses claim" },
                new ClaimType { Id = 2, Name = "Accident", Description = "Accident claim" },
                new ClaimType { Id = 3, Name = "Life", Description = "Life insurance claim" },
                new ClaimType { Id = 4, Name = "Disability", Description = "Disability claim" },
                new ClaimType { Id = 5, Name = "Critical Illness", Description = "Critical illness claim" }
            );
        }
    }
}
