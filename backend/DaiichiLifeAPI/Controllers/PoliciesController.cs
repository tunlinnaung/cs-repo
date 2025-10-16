using Microsoft.AspNetCore.Mvc;
using DaiichiLifeAPI.Models;
using DaiichiLifeAPI.Repositories;

namespace DaiichiLifeAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PoliciesController : ControllerBase
    {
        private readonly IRepository<Policy> _policyRepository;

        public PoliciesController(IRepository<Policy> policyRepository)
        {
            _policyRepository = policyRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Policy>>> GetPolicies()
        {
            var policies = await _policyRepository.GetAllAsync();
            return Ok(policies);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Policy>> GetPolicy(Guid id)
        {
            var policy = await _policyRepository.GetByIdAsync(id);
            if (policy == null)
            {
                return NotFound();
            }
            return Ok(policy);
        }

        [HttpPost]
        public async Task<ActionResult<Policy>> CreatePolicy(Policy policy)
        {
            policy.Id = Guid.NewGuid();
            policy.CreatedAt = DateTime.UtcNow;
            policy.UpdatedAt = DateTime.UtcNow;
            
            await _policyRepository.AddAsync(policy);
            await _policyRepository.SaveChangesAsync();
            
            return CreatedAtAction(nameof(GetPolicy), new { id = policy.Id }, policy);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePolicy(Guid id, Policy policy)
        {
            if (id != policy.Id)
            {
                return BadRequest();
            }

            policy.UpdatedAt = DateTime.UtcNow;
            await _policyRepository.UpdateAsync(policy);
            await _policyRepository.SaveChangesAsync();
            
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePolicy(Guid id)
        {
            var policy = await _policyRepository.GetByIdAsync(id);
            if (policy == null)
            {
                return NotFound();
            }

            await _policyRepository.DeleteAsync(policy);
            await _policyRepository.SaveChangesAsync();
            
            return NoContent();
        }
    }
}
