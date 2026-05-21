DROP DATABASE IF EXISTS mk_cars;
CREATE DATABASE mk_cars;
USE mk_cars;

CREATE TABLE Admins (
  AdminID INT AUTO_INCREMENT PRIMARY KEY,
  FullName VARCHAR(255) NOT NULL,
  Username VARCHAR(100) UNIQUE NOT NULL,
  Password VARCHAR(255) NOT NULL,
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE mk_post (
  PostID INT AUTO_INCREMENT PRIMARY KEY,
  PostName VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE mk_employees (
  EmployeeID INT AUTO_INCREMENT PRIMARY KEY,
  PostID INT NOT NULL,
  FirstName VARCHAR(100) NOT NULL,
  LastName VARCHAR(100) NOT NULL,
  Gender ENUM('Male','Female','Other') NOT NULL,
  DateOfBirth DATE NOT NULL,
  Email VARCHAR(255) UNIQUE NOT NULL,
  PhoneNumber VARCHAR(50) NOT NULL,
  Position VARCHAR(150) NOT NULL,
  HireDate DATE NOT NULL,
  Salary DECIMAL(12,2) NOT NULL DEFAULT 0,
  Status ENUM('Active','Inactive','On Leave','Terminated') NOT NULL DEFAULT 'Active',
  Department VARCHAR(150) NOT NULL,
  Adress VARCHAR(255) NOT NULL,
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (PostID) REFERENCES mk_post(PostID) ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE mk_user (
  UserID INT AUTO_INCREMENT PRIMARY KEY,
  EmployeeID INT UNIQUE NOT NULL,
  UserName VARCHAR(100) UNIQUE NOT NULL,
  Password VARCHAR(255) NOT NULL,
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (EmployeeID) REFERENCES mk_employees(EmployeeID) ON DELETE CASCADE ON UPDATE CASCADE
);

INSERT INTO Admins (FullName, Username, Password)
VALUES ('Main HR Administrator', 'hradmin', '$2b$10$jyNCCB2iMC7BiSn.RFUkeeCJcdRfMeuYGrvMeRz.gOub.Ge8kRkyS');

INSERT INTO mk_post (PostName)
VALUES
('Human Resource Officer'),
('Accountant'),
('Software Developer'),
('Security Guard'),
('Receptionist'),
('Sales Manager');

INSERT INTO mk_employees
(PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber, Position, HireDate, Salary, Status, Department, Adress)
VALUES
(3, 'Kelvin', 'Shimwa', 'Male', '2004-05-10', 'kelvin@example.com', '0788000001', 'Software Developer', '2026-01-15', 450000.00, 'Active', 'Technology', 'Kigali'),
(2, 'Alice', 'Uwase', 'Female', '1998-08-22', 'alice@example.com', '0788000002', 'Accountant', '2025-06-01', 380000.00, 'Active', 'Finance', 'Musanze');

INSERT INTO mk_user (EmployeeID, UserName, Password)
VALUES (1, 'kelvin', '$2b$10$GqdAC.SEj/1TPHTEcXeKye25ojK8IQ.Z78ZFe7csLsO8Phmy4y9jy');
