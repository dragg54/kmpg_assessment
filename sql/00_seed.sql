-- PostgreSQL minimal baseline for both tracks. Senior candidates extend the schema.
CREATE DATABASE IF NOT EXISTS kpmg_assessment

USE kpmg_assessment

CREATE TABLE IF NOT EXISTS Tasks (
 TaskID  id INT PRIMARY KEY AUTO_INCREMENT,
 Title VARCHAR(200) NOT NULL,
 Description VARCHAR(500),
 Status VARCHAR(20) NOT NULL DEFAULT 'pending',
 Priority VARCHAR(20) NOT NULL DEFAULT 'medium',
 EstimatedHours TINYINT NOT NULL,
 AssignedTo INT,
 CreatedBy INT,
 CreatedAt TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
 CreatedAt TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPD,

  CONSTRAINT fk_tsk_usr_ass FOREIGN KEY (AssignedTo) REFERENCES Users(UserID)
  CONSTRAINT fk_tsk_usr_crt FOREIGN KEY (CreatedBy) REFERENCES Users(UserID)  
);
INSERT INTO Tasks (Title, Description, Status, Priority)
SELECT v.Title,v.Description,v.Status,v.Priority FROM (VALUES
 ('Fix login bug','Investigate login','completed','high'),
 ('Build dashboard','Create UI','pending','medium'),
 ('Update API','Improve endpoint','completed','high'),
 ('Write tests','Cover validation','pending','low'),
 ('Review documentation','Update README','pending','medium')
) AS v(Title,Description,Status,Priority)
WHERE NOT EXISTS (SELECT 1 FROM Tasks);

CREATE TABLE IF NOT EXISTS Users(
  UserID  id INT PRIMARY KEY AUTO_INCREMENT,,
  FullName VARCHAR(200) NOT NULL,
  Email VARCHAR(50) NOT NULL,
  PasswordHash VARCHAR(256) NOT NULL,
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )

CREATE TABLE IF NOT EXISTS TaskAudit(
  AuditID  id INT PRIMARY KEY AUTO_INCREMENT,
  TaskID id INT,
  ChangedBy VARCHAR(200) NOT NULL,
  OldStatus VARCHAR(256) NOT NULL,
  ChangedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

   CONSTRAINT fk_tsk_audit FOREIGN KEY (TaskId) REFERENCES Tasks(TaskID),
  CONSTRAINT fk_audt_usr FOREIGN KEY (ChangedBy) REFERENCES Users(UserID)  
)

CREATE INDEX idx_usr_tx ON Tasks(AssignedTo, Status) 