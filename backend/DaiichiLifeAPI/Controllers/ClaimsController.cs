using Microsoft.AspNetCore.Mvc;
using DaiichiLifeAPI.Models;
using DaiichiLifeAPI.Repositories;

namespace DaiichiLifeAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ClaimsController : ControllerBase
    {
        private readonly IRepository<Claim> _claimRepository;

        public ClaimsController(IRepository<Claim> claimRepository)
        {
            _claimRepository = claimRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Claim>>> GetClaims()
        {
            var claims = await _claimRepository.GetAllAsync();
            return Ok(claims);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Claim>> GetClaim(Guid id)
        {
            var claim = await _claimRepository.GetByIdAsync(id);
            if (claim == null)
            {
                return NotFound();
            }
            return Ok(claim);
        }

        [HttpPost]
        public async Task<ActionResult<Claim>> SubmitClaim(Claim claim)
        {
            claim.Id = Guid.NewGuid();
            claim.SubmittedDate = DateTime.UtcNow;
            claim.CreatedAt = DateTime.UtcNow;
            claim.UpdatedAt = DateTime.UtcNow;
            
            await _claimRepository.AddAsync(claim);
            await _claimRepository.SaveChangesAsync();
            
            return CreatedAtAction(nameof(GetClaim), new { id = claim.Id }, claim);
        }

        [HttpPatch("{id}/status")]
        public async Task<ActionResult<Claim>> UpdateClaimStatus(Guid id, [FromBody] StatusUpdate statusUpdate)
        {
            var claim = await _claimRepository.GetByIdAsync(id);
            if (claim == null)
            {
                return NotFound();
            }

            claim.Status = statusUpdate.Status;
            claim.UpdatedAt = DateTime.UtcNow;
            
            await _claimRepository.UpdateAsync(claim);
            await _claimRepository.SaveChangesAsync();
            
            return Ok(claim);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteClaim(Guid id)
        {
            var claim = await _claimRepository.GetByIdAsync(id);
            if (claim == null)
            {
                return NotFound();
            }

            await _claimRepository.DeleteAsync(claim);
            await _claimRepository.SaveChangesAsync();
            
            return NoContent();
        }
    }

    public class StatusUpdate
    {
        public string Status { get; set; } = string.Empty;
    }
}
