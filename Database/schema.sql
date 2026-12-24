-- =============================================================================
-- Database: restaurant_db
-- Restaurant Identity: Desi Zaika Restaurant (Pakistani Cuisine)
-- File: schema.sql
-- Currency: PKR (Stored as pure numeric DECIMAL(10, 2) values)
-- Engine: InnoDB | Character Set: utf8mb4
-- Note: This file is intended for INITIAL database setup.
-- =============================================================================

-- Step 1: Create Database
CREATE DATABASE IF NOT EXISTS `restaurant_db`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `restaurant_db`;

-- Step 2: Drop existing tables in reverse dependency order (child tables first)
-- Dropping in reverse order maintains referential integrity naturally
-- without needing to disable FOREIGN_KEY_CHECKS.
DROP TABLE IF EXISTS `Order_Items`;
DROP TABLE IF EXISTS `Orders`;
DROP TABLE IF EXISTS `Menu_Items`;
DROP TABLE IF EXISTS `Categories`;
DROP TABLE IF EXISTS `Users`;

-- =============================================================================
-- Table 1: Users
-- Stores credentials, roles, and Pakistani contact information for admins and customers.
-- =============================================================================
CREATE TABLE `Users` (
    `user_id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL UNIQUE,
    `password` VARCHAR(255) NOT NULL,
    `role` ENUM('admin', 'customer') NOT NULL DEFAULT 'customer',
    `phone` VARCHAR(20) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- Table 2: Categories
-- Stores Pakistani food categories (BBQ, Biryani & Rice, Karahi & Handi, etc.).
-- =============================================================================
CREATE TABLE `Categories` (
    `category_id` INT AUTO_INCREMENT PRIMARY KEY,
    `category_name` VARCHAR(50) NOT NULL UNIQUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- Table 3: Menu_Items
-- Stores dishes, PKR pricing, description, and real-time kitchen availability.
-- =============================================================================
CREATE TABLE `Menu_Items` (
    `item_id` INT AUTO_INCREMENT PRIMARY KEY,
    `category_id` INT NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `description` TEXT NULL,
    `price` DECIMAL(10, 2) NOT NULL CHECK (`price` >= 0.00),
    `availability` BOOLEAN NOT NULL DEFAULT TRUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_menu_category`
        FOREIGN KEY (`category_id`)
        REFERENCES `Categories` (`category_id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- Table 4: Orders
-- Stores order headers including customer ID, order date, total (PKR), status, and Pakistani delivery address.
-- =============================================================================
CREATE TABLE `Orders` (
    `order_id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `order_date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `total_amount` DECIMAL(10, 2) NOT NULL DEFAULT 0.00 CHECK (`total_amount` >= 0.00),
    `status` ENUM('Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Pending',
    `delivery_address` VARCHAR(255) NOT NULL,
    CONSTRAINT `fk_orders_user`
        FOREIGN KEY (`user_id`)
        REFERENCES `Users` (`user_id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- Table 5: Order_Items
-- Junction/bridge table connecting Orders and Menu_Items (Many-to-Many).
-- unit_price preserves the historical purchase price in PKR at the time of checkout.
-- =============================================================================
CREATE TABLE `Order_Items` (
    `order_item_id` INT AUTO_INCREMENT PRIMARY KEY,
    `order_id` INT NOT NULL,
    `item_id` INT NOT NULL,
    `quantity` INT NOT NULL DEFAULT 1 CHECK (`quantity` > 0),
    `unit_price` DECIMAL(10, 2) NOT NULL CHECK (`unit_price` >= 0.00),
    CONSTRAINT `fk_order_items_order`
        FOREIGN KEY (`order_id`)
        REFERENCES `Orders` (`order_id`)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT `fk_order_items_item`
        FOREIGN KEY (`item_id`)
        REFERENCES `Menu_Items` (`item_id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    UNIQUE KEY `uq_order_item` (`order_id`, `item_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
