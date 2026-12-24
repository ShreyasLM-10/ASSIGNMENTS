CREATE DATABASE course_management;

USE course_management;

CREATE TABLE users (
    userId INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    phone VARCHAR(15),
    designation VARCHAR(100),
    role VARCHAR(50),
    status VARCHAR(20) DEFAULT 'active'
);

CREATE TABLE courses (
    courseId INT AUTO_INCREMENT PRIMARY KEY,
    courseName VARCHAR(150),
    description TEXT,
    startDate DATE,
    endDate DATE,
    totalPlannedHours INT,
    status VARCHAR(20) DEFAULT 'active'
);

CREATE TABLE modules (
    moduleId INT AUTO_INCREMENT PRIMARY KEY,
    courseId INT,
    moduleName VARCHAR(150),
    description TEXT,
    plannedHours INT,
    status VARCHAR(20) DEFAULT 'active',
    FOREIGN KEY (courseId)
    REFERENCES courses(courseId)
);