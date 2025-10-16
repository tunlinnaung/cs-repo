-- Create Database
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'DaiichiLifeDB')
BEGIN
    CREATE DATABASE DaiichiLifeDB;
END
GO

USE DaiichiLifeDB;
GO

-- Create Users Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
BEGIN
    CREATE TABLE Users (
        Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
        Name NVARCHAR(100) NOT NULL,
        Email NVARCHAR(100) NOT NULL UNIQUE,
        Phone NVARCHAR(20) NOT NULL,
        Avatar NVARCHAR(200) NULL,
        CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE()
    );
END
GO

-- Create Policies Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Policies')
BEGIN
    CREATE TABLE Policies (
        Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
        PolicyNumber NVARCHAR(50) NOT NULL UNIQUE,
        Type NVARCHAR(100) NOT NULL,
        Coverage DECIMAL(18, 2) NOT NULL,
        Premium DECIMAL(18, 2) NOT NULL,
        Status NVARCHAR(20) NOT NULL DEFAULT 'Active',
        StartDate DATETIME2 NOT NULL,
        EndDate DATETIME2 NOT NULL,
        UserId UNIQUEIDENTIFIER NOT NULL,
        CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        CONSTRAINT FK_Policies_Users FOREIGN KEY (UserId) REFERENCES Users(Id)
    );

    CREATE INDEX IX_Policies_PolicyNumber ON Policies(PolicyNumber);
    CREATE INDEX IX_Policies_UserId ON Policies(UserId);
    CREATE INDEX IX_Policies_Status ON Policies(Status);
END
GO

-- Create ClaimTypes Table (Configuration/Reference Data) - MUST BE CREATED BEFORE Claims
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ClaimTypes')
BEGIN
    CREATE TABLE ClaimTypes (
        Id INT PRIMARY KEY IDENTITY(1,1),
        Name NVARCHAR(100) NOT NULL,
        Description NVARCHAR(500) NOT NULL,
        IsActive BIT NOT NULL DEFAULT 1,
        CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE()
    );
END
GO

-- Create Claims Table (AFTER ClaimTypes)
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Claims')
BEGIN
    CREATE TABLE Claims (
        Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
        PolicyId UNIQUEIDENTIFIER NOT NULL,
        ClaimNumber NVARCHAR(50) NOT NULL UNIQUE,
        ClaimTypeId INT NOT NULL,
        Amount DECIMAL(18, 2) NOT NULL,
        Status NVARCHAR(20) NOT NULL DEFAULT 'Pending',
        SubmittedDate DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        Description NVARCHAR(500) NOT NULL,
        CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        CONSTRAINT FK_Claims_Policies FOREIGN KEY (PolicyId) REFERENCES Policies(Id),
        CONSTRAINT FK_Claims_ClaimTypes FOREIGN KEY (ClaimTypeId) REFERENCES ClaimTypes(Id)
    );

    CREATE INDEX IX_Claims_ClaimNumber ON Claims(ClaimNumber);
    CREATE INDEX IX_Claims_PolicyId ON Claims(PolicyId);
    CREATE INDEX IX_Claims_ClaimTypeId ON Claims(ClaimTypeId);
    CREATE INDEX IX_Claims_Status ON Claims(Status);
END
GO

-- Create Payments Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Payments')
BEGIN
    CREATE TABLE Payments (
        Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
        PolicyId UNIQUEIDENTIFIER NOT NULL,
        Amount DECIMAL(18, 2) NOT NULL,
        Status NVARCHAR(20) NOT NULL DEFAULT 'Pending',
        Method NVARCHAR(50) NOT NULL,
        Date DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        Description NVARCHAR(200) NOT NULL,
        CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        CONSTRAINT FK_Payments_Policies FOREIGN KEY (PolicyId) REFERENCES Policies(Id)
    );

    CREATE INDEX IX_Payments_PolicyId ON Payments(PolicyId);
    CREATE INDEX IX_Payments_Status ON Payments(Status);
    CREATE INDEX IX_Payments_Date ON Payments(Date);
END
GO

PRINT 'Database schema created successfully with proper foreign key relationships!';
