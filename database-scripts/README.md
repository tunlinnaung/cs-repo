# Database Scripts for Daiichi Life Myanmar Insurance API

## Overview
This directory contains SQL scripts to set up the MSSQL database for the Daiichi Life Myanmar Insurance Management System.

## Scripts Execution Order

1. **01-CreateDatabase.sql** - Creates the database and all tables
2. **02-SeedClaimTypes.sql** - Seeds the ClaimTypes configuration table
3. **03-SeedSampleData.sql** - Seeds sample data for testing

## Database Schema

### Tables

#### Users
- Stores policyholder information
- Primary key: Id (UNIQUEIDENTIFIER)
- Unique constraint on Email

#### Policies
- Stores insurance policy information
- Primary key: Id (UNIQUEIDENTIFIER)
- Foreign key: UserId references Users(Id)
- Unique constraint on PolicyNumber

#### Claims
- Stores insurance claim submissions
- Primary key: Id (UNIQUEIDENTIFIER)
- Foreign key: PolicyId references Policies(Id)
- Unique constraint on ClaimNumber

#### Payments
- Stores payment transaction records
- Primary key: Id (UNIQUEIDENTIFIER)
- Foreign key: PolicyId references Policies(Id)

#### ClaimTypes (Configuration)
- Reference data for claim types
- Primary key: Id (INT IDENTITY)
- Preloaded with common claim types

## Connection String

Update the connection string in `appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=DaiichiLifeDB;User Id=YOUR_USER;Password=YOUR_PASSWORD;TrustServerCertificate=True;"
  }
}
```

## Running the Scripts

### Option 1: Using SQL Server Management Studio (SSMS)
1. Open SSMS and connect to your SQL Server instance
2. Open and execute scripts in order:
   - 01-CreateDatabase.sql
   - 02-SeedClaimTypes.sql
   - 03-SeedSampleData.sql

### Option 2: Using sqlcmd
```bash
sqlcmd -S localhost -U sa -P YourPassword -i 01-CreateDatabase.sql
sqlcmd -S localhost -U sa -P YourPassword -i 02-SeedClaimTypes.sql
sqlcmd -S localhost -U sa -P YourPassword -i 03-SeedSampleData.sql
```

### Option 3: Using Entity Framework Core Migrations
```bash
cd backend/DaiichiLifeAPI
dotnet ef migrations add InitialCreate
dotnet ef database update
```

## Sample Data

The scripts include sample data:
- 1 user (John Doe)
- 2 policies (Life Insurance and Health Insurance)
- 2 claims (Medical and Accident)
- 5 payment records

## Notes

- All primary keys use UNIQUEIDENTIFIER (GUID) for better distribution in distributed systems
- Timestamps use DATETIME2 for better precision
- Decimal columns use (18,2) precision for monetary values
- Foreign keys have appropriate indexes for performance
- ClaimTypes table is preloaded with common insurance claim types
