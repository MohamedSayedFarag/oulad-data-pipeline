
-- CREATE DATABASE

CREATE DATABASE [UniversityPerformanceDB];
GO

USE [UniversityPerformanceDB];
GO

-- STAGING TABLES - Raw source data

CREATE TABLE dbo.Stg_Courses (
    [code_module] VARCHAR(20) NULL,
    [code_presentation] VARCHAR(20) NULL,
    [module_presentation_length] VARCHAR(50) NULL
);
GO

CREATE TABLE dbo.Stg_StudentInfo (
    [code_module] VARCHAR(20) NULL,
    [code_presentation] VARCHAR(20) NULL,
    [id_student] VARCHAR(50) NULL,
    [gender] VARCHAR(20) NULL,
    [region] VARCHAR(100) NULL,
    [highest_education] VARCHAR(100) NULL,
    [imd_band] VARCHAR(50) NULL,
    [age_band] VARCHAR(50) NULL,
    [num_of_prev_attempts] VARCHAR(50) NULL,
    [studied_credits] VARCHAR(50) NULL,
    [disability] VARCHAR(20) NULL,
    [final_result] VARCHAR(50) NULL
);
GO

CREATE TABLE dbo.Stg_StudentRegistration (
    [code_module] VARCHAR(20) NULL,
    [code_presentation] VARCHAR(20) NULL,
    [id_student] VARCHAR(50) NULL,
    [date_registration] VARCHAR(50) NULL,
    [date_unregistration] VARCHAR(50) NULL
);
GO

CREATE TABLE dbo.Stg_Assessments (
    [code_module] VARCHAR(20) NULL,
    [code_presentation] VARCHAR(20) NULL,
    [id_assessment] VARCHAR(50) NULL,
    [assessment_type] VARCHAR(50) NULL,
    [date] VARCHAR(50) NULL,
    [weight] VARCHAR(50) NULL
);
GO

CREATE TABLE dbo.Stg_StudentAssessment (
    [id_assessment] VARCHAR(50) NULL,
    [id_student] VARCHAR(50) NULL,
    [date_submitted] VARCHAR(50) NULL,
    [is_banked] VARCHAR(50) NULL,
    [score] VARCHAR(50) NULL
);
GO

CREATE TABLE dbo.Stg_VLE (
    [id_site] VARCHAR(50) NULL,
    [code_module] VARCHAR(20) NULL,
    [code_presentation] VARCHAR(20) NULL,
    [activity_type] VARCHAR(100) NULL,
    [week_from] VARCHAR(50) NULL,
    [week_to] VARCHAR(50) NULL
);
GO

CREATE TABLE dbo.Stg_StudentVLE (
    [code_module] VARCHAR(20) NULL,
    [code_presentation] VARCHAR(20) NULL,
    [id_student] VARCHAR(50) NULL,
    [id_site] VARCHAR(50) NULL,
    [date] VARCHAR(50) NULL,
    [sum_click] VARCHAR(50) NULL
);
GO

-- FINAL TABLES - Transformed data

CREATE TABLE dbo.Courses (
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [module_presentation_length] INT NULL
);
GO

CREATE TABLE dbo.StudentInfo (
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [id_student] INT NULL,
    [gender] VARCHAR(10) NULL,
    [region] VARCHAR(100) NULL,
    [highest_education] VARCHAR(100) NULL,
    [imd_band] VARCHAR(30) NULL,
    [age_band] VARCHAR(20) NULL,
    [num_of_prev_attempts] INT NULL,
    [studied_credits] INT NULL,
    [disability] VARCHAR(10) NULL,
    [final_result] VARCHAR(20) NULL
);
GO

CREATE TABLE dbo.StudentRegistration (
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [id_student] INT NULL,
    [date_registration] INT NULL,
    [date_unregistration] INT NULL
);
GO

CREATE TABLE dbo.Assessments (
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [id_assessment] INT NULL,
    [assessment_type] VARCHAR(20) NULL,
    [date] INT NULL,
    [weight] DECIMAL(5,2) NULL
);
GO

CREATE TABLE dbo.StudentAssessment (
    [id_assessment] INT NULL,
    [id_student] INT NULL,
    [date_submitted] INT NULL,
    [is_banked] BIT NULL,
    [score] DECIMAL(5,2) NULL,
    [HasScore] INT NULL,
    [LateSubmission] INT NULL
);
GO

CREATE TABLE dbo.VLE (
    [id_site] INT NULL,
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [activity_type] VARCHAR(50) NULL,
    [week_from] INT NULL,
    [week_to] INT NULL
);
GO

CREATE TABLE dbo.StudentVLE (
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [id_student] INT NULL,
    [id_site] INT NULL,
    [date] INT NULL,
    [sum_click] INT NULL
);
GO

-- REJECTED TABLES - Records that fail validation

CREATE TABLE dbo.Rejected_StudentInfo (
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [id_student] INT NULL,
    [gender] VARCHAR(10) NULL,
    [region] VARCHAR(100) NULL,
    [highest_education] VARCHAR(100) NULL,
    [imd_band] VARCHAR(30) NULL,
    [age_band] VARCHAR(20) NULL,
    [num_of_prev_attempts] INT NULL,
    [studied_credits] INT NULL,
    [disability] VARCHAR(10) NULL,
    [final_result] VARCHAR(20) NULL
);
GO

CREATE TABLE dbo.Rejected_StudentRegistration (
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [id_student] INT NULL,
    [date_registration] INT NULL,
    [date_unregistration] INT NULL
);
GO

CREATE TABLE dbo.Rejected_Assessments (
    [code_module] VARCHAR(10) NULL,
    [code_presentation] VARCHAR(10) NULL,
    [id_assessment] INT NULL,
    [assessment_type] VARCHAR(20) NULL,
    [date] INT NULL,
    [weight] DECIMAL(5,2) NULL
);
GO

CREATE TABLE dbo.Rejected_StudentAssessment (
    [id_assessment] VARCHAR(50) NULL,
    [id_student] VARCHAR(50) NULL,
    [date_submitted] VARCHAR(50) NULL,
    [is_banked] VARCHAR(50) NULL,
    [score] VARCHAR(50) NULL,
    [RejectionReason] NVARCHAR(100) NULL
);
GO

CREATE TABLE dbo.Rejected_VLE (
    [id_site] VARCHAR(50) NULL,
    [code_module] VARCHAR(20) NULL,
    [code_presentation] VARCHAR(20) NULL,
    [activity_type] VARCHAR(100) NULL,
    [week_from] VARCHAR(50) NULL,
    [week_to] VARCHAR(50) NULL,
    [RejectionReason] NVARCHAR(100) NULL
);
GO

CREATE TABLE dbo.Rejected_StudentVLE (
    [code_module] VARCHAR(20) NULL,
    [code_presentation] VARCHAR(20) NULL,
    [id_student] VARCHAR(50) NULL,
    [id_site] VARCHAR(50) NULL,
    [date] VARCHAR(50) NULL,
    [sum_click] VARCHAR(50) NULL,
    [RejectionReason] NVARCHAR(100) NULL
);
GO
