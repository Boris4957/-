-- Създаване на базата данни electronics
CREATE DATABASE IF NOT EXISTS electronics;
USE electronics;

-- Таблица за регистрирани потребители
-- Паролите се съхраняват като хеширани низове
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(50),
  last_name VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Индекс за по-бързо търсене по потребителско име и имейл
CREATE INDEX idx_username ON users(username);
CREATE INDEX idx_email ON users(email);
