using Microsoft.AspNetCore.Mvc;
using DaiichiLifeAPI.Models;
using DaiichiLifeAPI.Repositories;

namespace DaiichiLifeAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentsController : ControllerBase
    {
        private readonly IRepository<Payment> _paymentRepository;

        public PaymentsController(IRepository<Payment> paymentRepository)
        {
            _paymentRepository = paymentRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Payment>>> GetPayments()
        {
            var payments = await _paymentRepository.GetAllAsync();
            return Ok(payments);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Payment>> GetPayment(Guid id)
        {
            var payment = await _paymentRepository.GetByIdAsync(id);
            if (payment == null)
            {
                return NotFound();
            }
            return Ok(payment);
        }

        [HttpGet("policy/{policyId}")]
        public async Task<ActionResult<IEnumerable<Payment>>> GetPaymentsByPolicy(Guid policyId)
        {
            var payments = await _paymentRepository.FindAsync(p => p.PolicyId == policyId);
            return Ok(payments);
        }

        [HttpPost]
        public async Task<ActionResult<Payment>> CreatePayment(Payment payment)
        {
            payment.Id = Guid.NewGuid();
            payment.Date = DateTime.UtcNow;
            payment.CreatedAt = DateTime.UtcNow;
            
            await _paymentRepository.AddAsync(payment);
            await _paymentRepository.SaveChangesAsync();
            
            return CreatedAtAction(nameof(GetPayment), new { id = payment.Id }, payment);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePayment(Guid id)
        {
            var payment = await _paymentRepository.GetByIdAsync(id);
            if (payment == null)
            {
                return NotFound();
            }

            await _paymentRepository.DeleteAsync(payment);
            await _paymentRepository.SaveChangesAsync();
            
            return NoContent();
        }
    }
}
