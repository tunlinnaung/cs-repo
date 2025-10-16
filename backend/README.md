# Daiichi Life Myanmar - Backend API

.NET Core 8.0 Web API for Daiichi Life Myanmar insurance management system.

## Clean Architecture

This API follows clean architecture and repository pattern:

### Layers

1. **Models** - Entity models (Policy, Claim, Payment, User, ClaimType)
2. **Data** - DbContext and database configuration
3. **Repositories** - Generic repository pattern implementation
4. **Controllers** - REST API endpoints

## Project Structure

```
DaiichiLifeAPI/
├── Models/
│   ├── Policy.cs
│   ├── Claim.cs
│   ├── Payment.cs
│   ├── User.cs
│   └── ClaimType.cs
├── Data/
│   └── ApplicationDbContext.cs
├── Repositories/
│   ├── IRepository.cs
│   └── Repository.cs
├── Controllers/
│   ├── PoliciesController.cs
│   ├── ClaimsController.cs
│   └── PaymentsController.cs
├── Program.cs
├── appsettings.json
└── DaiichiLifeAPI.csproj
```

## Setup

### 1. Install Dependencies

```bash
dotnet restore
```

### 2. Configure Database

Update `appsettings.json` with your MSSQL connection string:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=DaiichiLifeDB;User Id=YOUR_USER;Password=YOUR_PASSWORD;TrustServerCertificate=True;"
  }
}
```

### 3. Database Migration

#### Option A: Using Entity Framework Migrations

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

#### Option B: Using SQL Scripts

Run the scripts in `database-scripts/` folder in order:
1. 01-CreateDatabase.sql
2. 02-SeedClaimTypes.sql
3. 03-SeedSampleData.sql

### 4. Run the API

```bash
dotnet run
```

The API will be available at:
- HTTP: `http://localhost:5001`
- Swagger UI: `http://localhost:5001/swagger`

## API Endpoints

### Policies API
- `GET /api/policies` - Get all policies
- `GET /api/policies/{id}` - Get policy by ID
- `POST /api/policies` - Create policy
- `PUT /api/policies/{id}` - Update policy
- `DELETE /api/policies/{id}` - Delete policy

### Claims API
- `GET /api/claims` - Get all claims
- `GET /api/claims/{id}` - Get claim by ID
- `POST /api/claims` - Submit claim
- `PATCH /api/claims/{id}/status` - Update claim status
- `DELETE /api/claims/{id}` - Delete claim

### Payments API
- `GET /api/payments` - Get all payments
- `GET /api/payments/{id}` - Get payment by ID
- `GET /api/payments/policy/{policyId}` - Get payments by policy
- `POST /api/payments` - Create payment
- `DELETE /api/payments/{id}` - Delete payment

## Repository Pattern

The API uses generic repository pattern for data access:

```csharp
public interface IRepository<T> where T : class
{
    Task<IEnumerable<T>> GetAllAsync();
    Task<T?> GetByIdAsync(Guid id);
    Task<IEnumerable<T>> FindAsync(Expression<Func<T, bool>> predicate);
    Task<T> AddAsync(T entity);
    Task UpdateAsync(T entity);
    Task DeleteAsync(T entity);
    Task<int> SaveChangesAsync();
}
```

## Database Models

### Policy
- Id, PolicyNumber, Type, Coverage, Premium
- Status, StartDate, EndDate
- UserId (Foreign Key)

### Claim
- Id, ClaimNumber, Type, Amount
- Status, SubmittedDate, Description
- PolicyId (Foreign Key)

### Payment
- Id, Amount, Status, Method
- Date, Description
- PolicyId (Foreign Key)

### ClaimType (Configuration)
- Id, Name, Description, IsActive

## Features

- RESTful API with proper HTTP verbs
- Entity Framework Core with MSSQL
- Repository pattern for clean data access
- Swagger/OpenAPI documentation
- CORS enabled for cross-origin requests
- Generic repository implementation
- Proper indexes for performance

## Development

### Adding New Entity

1. Create model in `Models/` folder
2. Add DbSet in `ApplicationDbContext.cs`
3. Configure relationships in `OnModelCreating`
4. Create controller in `Controllers/` folder
5. Register repository in `Program.cs`

### Database Migrations

```bash
# Add migration
dotnet ef migrations add MigrationName

# Update database
dotnet ef database update

# Remove last migration
dotnet ef migrations remove
```

## Testing

Use Swagger UI at `/swagger` to test all API endpoints interactively.

## Production Considerations

- Update CORS policy to specific origins
- Add authentication and authorization
- Implement logging and error handling
- Add input validation and DTOs
- Configure HTTPS certificate
- Set up proper connection string management
