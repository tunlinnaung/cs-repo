# Daiichi Life Myanmar Insurance Management System

A complete mobile insurance management solution with React Native mobile app and .NET Core backend API.

## Project Structure

```
├── mobile/                 # React Native mobile application
│   ├── src/
│   │   ├── presentation/  # UI screens and components
│   │   ├── domain/        # Business entities and interfaces
│   │   └── data/          # API clients and repositories
│   ├── App.tsx
│   └── package.json
│
├── backend/               # .NET Core Web API
│   └── DaiichiLifeAPI/
│       ├── Models/        # Entity models
│       ├── Data/          # DbContext
│       ├── Repositories/  # Repository pattern implementation
│       ├── Controllers/   # API endpoints
│       └── Program.cs
│
└── database-scripts/      # MSSQL database scripts
    ├── 01-CreateDatabase.sql
    ├── 02-SeedClaimTypes.sql
    └── 03-SeedSampleData.sql
```

## Architecture

### Mobile App (React Native)
- **Clean Architecture** with separation of concerns
- **Presentation Layer**: React Native screens and components
- **Domain Layer**: Business entities (Policy, Claim, Payment, User)
- **Data Layer**: API client and repository pattern
- **Navigation**: React Navigation with bottom tabs
- **State Management**: React hooks and Context API
- **API Communication**: Axios with interceptors for auth

### Backend (.NET Core 8.0)
- **RESTful API** with ASP.NET Core Web API
- **Repository Pattern** for data access
- **Entity Framework Core** with Code-First approach
- **MSSQL Database** with proper indexing
- **Swagger/OpenAPI** documentation
- **CORS** enabled for cross-origin requests

### Database (MSSQL)
- **Users**: Policyholder information
- **Policies**: Insurance policy details
- **Claims**: Claim submissions and tracking
- **Payments**: Payment history and transactions
- **ClaimTypes**: Configuration/reference data

## Getting Started

### Prerequisites
- Node.js 18+ (for React Native)
- .NET 8.0 SDK (for backend)
- MSSQL Server (for database)
- Expo CLI (for mobile app)

### Mobile App Setup

```bash
cd mobile
npm install
npm start
```

### Backend API Setup

```bash
cd backend/DaiichiLifeAPI

# Restore packages
dotnet restore

# Update connection string in appsettings.json
# Server=YOUR_SERVER;Database=DaiichiLifeDB;User Id=YOUR_USER;Password=YOUR_PASSWORD

# Run migrations (alternative to SQL scripts)
dotnet ef migrations add InitialCreate
dotnet ef database update

# Run the API
dotnet run
```

The API will be available at `http://localhost:5001`

### Database Setup

#### Option 1: Run SQL Scripts
```bash
# Using sqlcmd
sqlcmd -S localhost -U sa -P YourPassword -i database-scripts/01-CreateDatabase.sql
sqlcmd -S localhost -U sa -P YourPassword -i database-scripts/02-SeedClaimTypes.sql
sqlcmd -S localhost -U sa -P YourPassword -i database-scripts/03-SeedSampleData.sql
```

#### Option 2: Use Entity Framework Migrations
```bash
cd backend/DaiichiLifeAPI
dotnet ef database update
```

## API Endpoints

### Policies
- `GET /api/policies` - Get all policies
- `GET /api/policies/{id}` - Get policy by ID
- `POST /api/policies` - Create new policy
- `PUT /api/policies/{id}` - Update policy
- `DELETE /api/policies/{id}` - Delete policy

### Claims
- `GET /api/claims` - Get all claims
- `GET /api/claims/{id}` - Get claim by ID
- `POST /api/claims` - Submit new claim
- `PATCH /api/claims/{id}/status` - Update claim status
- `DELETE /api/claims/{id}` - Delete claim

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments/{id}` - Get payment by ID
- `GET /api/payments/policy/{policyId}` - Get payments by policy
- `POST /api/payments` - Create new payment
- `DELETE /api/payments/{id}` - Delete payment

## Mobile App Features

- **Dashboard**: Overview of policies and quick actions
- **Policies**: View and manage insurance policies
- **Payments**: Payment history and new payment options
- **Claims**: Submit and track claims
- **Profile**: User settings and account management
- **Bilingual Support**: English and Myanmar languages
- **Myanmar Payment Methods**: KBZ Pay, AYA Pay, Wave Pay, CB Pay, OK Dollar, MPitesan

## Configuration

### Mobile App API URL
Update the API base URL in `mobile/src/data/api/apiClient.ts`:
```typescript
const API_BASE_URL = 'http://YOUR_API_URL:5001/api';
```

### Backend Database Connection
Update in `backend/DaiichiLifeAPI/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=DaiichiLifeDB;User Id=YOUR_USER;Password=YOUR_PASSWORD;TrustServerCertificate=True;"
  }
}
```

## Technologies Used

### Mobile
- React Native
- TypeScript
- Expo
- React Navigation
- Axios
- AsyncStorage

### Backend
- .NET Core 8.0
- ASP.NET Core Web API
- Entity Framework Core
- MSSQL Server
- Swagger/OpenAPI

## Architecture Fixes Applied ✅

### 1. JSON Serialization (camelCase)
**Issue**: .NET API returned PascalCase JSON (Coverage, PolicyNumber) while React Native expected camelCase (coverage, policyNumber).

**Solution**: Configured camelCase JSON serialization in `backend/DaiichiLifeAPI/Program.cs`:
```csharp
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    });
```

### 2. Foreign Key Relationships
**Issue**: Claims table stored claim type as a free-form string instead of using a foreign key to the ClaimTypes table.

**Solution**: 
- Updated `Claim` model to use `ClaimTypeId` foreign key
- Added relationship configuration in `ApplicationDbContext`
- Updated database scripts with proper FK constraints
- Updated React Native `Claim` entity to match

**Benefits**: Data integrity, validation, consistent claim categorization

### 3. API Contract Consistency
- All TypeScript interfaces match .NET models exactly
- camelCase JSON throughout the system
- Proper relational data loading (Claims include ClaimType)

See [ARCHITECTURE_FIXES.md](ARCHITECTURE_FIXES.md) for complete details.

## Development Notes

- The mobile app uses Expo for easier development and testing
- The backend includes Swagger UI for API testing (available at `/swagger`)
- Sample data is included for testing purposes
- CORS is configured to allow all origins in development (update for production)
- All API requests include JWT authentication support via interceptors
- **Critical**: API responses use camelCase to match React Native expectations

## License

Proprietary - Daiichi Life Myanmar

## Support

For issues and questions, contact the development team.
