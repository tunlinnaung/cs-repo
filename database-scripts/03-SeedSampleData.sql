-- Seed Sample Data for Testing
USE DaiichiLifeDB;
GO

-- Insert Sample User
DECLARE @UserId UNIQUEIDENTIFIER = NEWID();

IF NOT EXISTS (SELECT * FROM Users WHERE Email = 'john.doe@example.com')
BEGIN
    INSERT INTO Users (Id, Name, Email, Phone, Avatar, CreatedAt, UpdatedAt)
    VALUES (@UserId, 'John Doe', 'john.doe@example.com', '+959123456789', NULL, GETUTCDATE(), GETUTCDATE());

    PRINT 'Sample user created with ID: ' + CAST(@UserId AS NVARCHAR(50));

    -- Insert Sample Policies
    DECLARE @Policy1Id UNIQUEIDENTIFIER = NEWID();
    DECLARE @Policy2Id UNIQUEIDENTIFIER = NEWID();

    INSERT INTO Policies (Id, PolicyNumber, Type, Coverage, Premium, Status, StartDate, EndDate, UserId, CreatedAt, UpdatedAt)
    VALUES 
        (@Policy1Id, 'POL-2025-001', 'Life Insurance', 500000000, 150000, 'Active', '2025-01-01', '2030-01-01', @UserId, GETUTCDATE(), GETUTCDATE()),
        (@Policy2Id, 'POL-2025-002', 'Health Insurance', 350000000, 97500, 'Active', '2025-01-15', '2026-01-15', @UserId, GETUTCDATE(), GETUTCDATE());

    PRINT 'Sample policies created!';

    -- Insert Sample Claims (using ClaimTypeId foreign key)
    INSERT INTO Claims (Id, PolicyId, ClaimNumber, ClaimTypeId, Amount, Status, SubmittedDate, Description, CreatedAt, UpdatedAt)
    VALUES 
        (NEWID(), @Policy1Id, 'CLM-2025-001', 1, 5000000, 'Approved', DATEADD(DAY, -30, GETUTCDATE()), 'Hospital treatment for illness', GETUTCDATE(), GETUTCDATE()),
        (NEWID(), @Policy2Id, 'CLM-2025-002', 2, 3500000, 'Processing', DATEADD(DAY, -15, GETUTCDATE()), 'Accident injury claim', GETUTCDATE(), GETUTCDATE());

    PRINT 'Sample claims created with proper ClaimType references!';

    -- Insert Sample Payments
    INSERT INTO Payments (Id, PolicyId, Amount, Status, Method, Date, Description, CreatedAt)
    VALUES 
        (NEWID(), @Policy1Id, 150000, 'Completed', 'KBZ Pay', DATEADD(MONTH, -3, GETUTCDATE()), 'Premium payment - January 2025', GETUTCDATE()),
        (NEWID(), @Policy1Id, 150000, 'Completed', 'Wave Money', DATEADD(MONTH, -2, GETUTCDATE()), 'Premium payment - February 2025', GETUTCDATE()),
        (NEWID(), @Policy1Id, 150000, 'Completed', 'AYA Pay', DATEADD(MONTH, -1, GETUTCDATE()), 'Premium payment - March 2025', GETUTCDATE()),
        (NEWID(), @Policy2Id, 97500, 'Completed', 'CB Pay', DATEADD(MONTH, -2, GETUTCDATE()), 'Premium payment - February 2025', GETUTCDATE()),
        (NEWID(), @Policy2Id, 97500, 'Pending', 'Bank Transfer', GETUTCDATE(), 'Premium payment - April 2025', GETUTCDATE());

    PRINT 'Sample payments created!';
END
ELSE
BEGIN
    PRINT 'Sample data already exists. Skipping seed.';
END
GO
