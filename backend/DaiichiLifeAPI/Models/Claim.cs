using System.ComponentModel.DataAnnotations;

namespace DaiichiLifeAPI.Models
{
    public class Claim
    {
        [Key]
        public Guid Id { get; set; }
        
        [Required]
        public Guid PolicyId { get; set; }
        
        [Required]
        [MaxLength(50)]
        public string ClaimNumber { get; set; } = string.Empty;
        
        [Required]
        public int ClaimTypeId { get; set; }
        
        public decimal Amount { get; set; }
        
        [Required]
        [MaxLength(20)]
        public string Status { get; set; } = "Pending";
        
        public DateTime SubmittedDate { get; set; } = DateTime.UtcNow;
        
        [MaxLength(500)]
        public string Description { get; set; } = string.Empty;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        
        public virtual Policy Policy { get; set; } = null!;
        public virtual ClaimType ClaimType { get; set; } = null!;
    }
}
