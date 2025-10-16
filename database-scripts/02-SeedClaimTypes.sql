-- Seed Claim Types Configuration Data
USE DaiichiLifeDB;
GO

-- Check if ClaimTypes already exist
IF NOT EXISTS (SELECT * FROM ClaimTypes)
BEGIN
    INSERT INTO ClaimTypes (Name, Description, IsActive)
    VALUES 
        ('Medical', 'Medical expenses and hospitalization claims', 1),
        ('Accident', 'Accident-related injury or death claims', 1),
        ('Life', 'Life insurance death benefit claims', 1),
        ('Disability', 'Disability and loss of income claims', 1),
        ('Critical Illness', 'Critical illness coverage claims', 1),
        ('Maternity', 'Maternity and childbirth related claims', 1),
        ('Dental', 'Dental treatment claims', 1),
        ('Vision', 'Vision and eye care claims', 1);

    PRINT 'Claim Types seeded successfully!';
END
ELSE
BEGIN
    PRINT 'Claim Types already exist. Skipping seed.';
END
GO
