-- Създаване на базата данни
CREATE DATABASE IF NOT EXISTS electronics_shop;
USE electronics_shop;

-- Таблица за потребители
-- Паролите се съхраняват като хеширани низове (bcrypt/scrypt)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Примерни данни (опционално)
-- Паролите в този файл са само за структура, реалните се генерират през приложението
-- INSERT INTO users (username, email, password_hash) VALUES ('admin', 'admin@example.com', '...'); 
