using System.ComponentModel.DataAnnotations;

namespace DaiichiLifeAPI.Models
{
    public class Payment
    {
        [Key]
        public Guid Id { get; set; }
        
        [Required]
        public Guid PolicyId { get; set; }
        
        public decimal Amount { get; set; }
        
        [Required]
        [MaxLength(20)]
        public string Status { get; set; } = "Pending";
        
        [Required]
        [MaxLength(50)]
        public string Method { get; set; } = string.Empty;
        
        public DateTime Date { get; set; } = DateTime.UtcNow;
        
        [MaxLength(200)]
        public string Description { get; set; } = string.Empty;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public virtual Policy Policy { get; set; } = null!;
    }
}
