using System.ComponentModel.DataAnnotations;

namespace DaiichiLifeAPI.Models
{
    public class Policy
    {
        [Key]
        public Guid Id { get; set; }
        
        [Required]
        [MaxLength(50)]
        public string PolicyNumber { get; set; } = string.Empty;
        
        [Required]
        [MaxLength(100)]
        public string Type { get; set; } = string.Empty;
        
        public decimal Coverage { get; set; }
        
        public decimal Premium { get; set; }
        
        [Required]
        [MaxLength(20)]
        public string Status { get; set; } = "Active";
        
        public DateTime StartDate { get; set; }
        
        public DateTime EndDate { get; set; }
        
        public Guid UserId { get; set; }
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        
        public virtual ICollection<Claim> Claims { get; set; } = new List<Claim>();
        public virtual ICollection<Payment> Payments { get; set; } = new List<Payment>();
    }
}
