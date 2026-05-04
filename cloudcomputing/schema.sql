-- SQL Script to create the ResumeAnalysis table in Azure SQL Database

CREATE TABLE ResumeAnalysis (
    ID INT IDENTITY(1,1) PRIMARY KEY,
    FileName NVARCHAR(255),
    CandidateName NVARCHAR(255),
    Email NVARCHAR(255),
    ATSScore INT,
    Skills NVARCHAR(MAX),
    Suggestions NVARCHAR(MAX),
    UploadDate DATETIME DEFAULT GETDATE()
);

-- Index for faster searches by FileName if needed
CREATE INDEX IX_ResumeAnalysis_FileName ON ResumeAnalysis(FileName);
