-- =============================================================================
-- Database: restaurant_db
-- Restaurant Identity: Desi Zaika Restaurant (Pakistani Cuisine)
-- File: queries.sql
-- Purpose: Practical, beginner-friendly SQL queries demonstrating key DBMS concepts.
-- All operations run strictly on the 5 core tables:
--   1. Users
--   2. Categories
--   3. Menu_Items
--   4. Orders
--   5. Order_Items
-- Currency: PKR (Values stored and calculated as pure numeric DECIMALs)
-- =============================================================================

USE `restaurant_db`;

-- =============================================================================
-- 1. DDL: CREATE DATABASE
-- =============================================================================

-- 1.1 Create Database (Ensures the restaurant database exists)
CREATE DATABASE IF NOT EXISTS `restaurant_db`;

-- =============================================================================
-- 2. DML: INSERT
-- Adds new rows into tables (Customer Registration, Adding Pakistani Dishes).
-- =============================================================================

-- 2.1 Customer Registration (Backend: POST /api/auth/register)
-- Registers a new customer with a verified bcrypt password hash
INSERT INTO `Users` (`name`, `email`, `password`, `role`, `phone`)
VALUES ('Bilal Tariq', 'bilal.t@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'customer', '+92-334-1122334');

-- 2.2 Adding a new food item to the Menu (Backend: POST /api/admin/menu)
-- Inserts a traditional dessert under Category 5 (Desserts) at Rs. 250.00
INSERT INTO `Menu_Items` (`category_id`, `name`, `description`, `price`, `availability`)
VALUES (5, 'Shahi Ras Malai', 'Soft homemade cottage cheese dumplings steeped in chilled saffron milk with crushed pistachios.', 250.00, TRUE);

-- =============================================================================
-- 3. DML: SELECT & WHERE
-- Retrieves specific data based on filtering conditions.
-- =============================================================================

-- 3.1 Admin / Customer Login check by email (Backend: POST /api/auth/login)
SELECT `user_id`, `name`, `email`, `password`, `role`
FROM `Users`
WHERE `email` = 'admin@desizaika.pk';

-- 3.2 Fetch available Pakistani budget dishes under Rs. 500 (Backend: GET /api/menu/budget)
SELECT `item_id`, `name`, `price`, `description`
FROM `Menu_Items`
WHERE `availability` = TRUE AND `price` <= 500.00;

-- =============================================================================
-- 4. DML: UPDATE
-- Modifies existing table data.
-- =============================================================================

-- 4.1 Update Order Status (Backend: PUT /api/orders/:id/status)
-- Kitchen updates order status to 'Preparing' as cooking begins
UPDATE `Orders`
SET `status` = 'Preparing'
WHERE `order_id` = 5;

-- 4.2 Toggle Menu Item availability (Backend: PUT /api/admin/menu/:id)
-- Admin marks an item as out-of-stock when fresh kitchen ingredients run out
UPDATE `Menu_Items`
SET `availability` = FALSE
WHERE `item_id` = 4;

-- =============================================================================
-- 5. DML: DELETE (Safe Demonstration)
-- Demonstrates safe deletion using temporary test records inside a transaction.
-- Using ROLLBACK guarantees existing sample data (including Order #6) is NEVER modified.
-- =============================================================================

-- 5.1 Safe Demonstration: Delete a temporary menu item
START TRANSACTION;

-- Step A: Insert a temporary test dish
INSERT INTO `Menu_Items` (`item_id`, `category_id`, `name`, `description`, `price`, `availability`)
VALUES (999, 1, 'Temporary Halwa Puri', 'Dish created solely to demonstrate safe DELETE', 150.00, FALSE);

-- Step B: Safely delete the temporary test dish
DELETE FROM `Menu_Items`
WHERE `item_id` = 999;

-- Step C: Rollback so database remains completely unchanged
ROLLBACK;


-- 5.2 Safe Demonstration: Delete a temporary order and its line items
START TRANSACTION;

-- Step A: Insert a temporary test order with a Pakistani address
INSERT INTO `Orders` (`order_id`, `user_id`, `order_date`, `total_amount`, `status`, `delivery_address`)
VALUES (999, 2, NOW(), 450.00, 'Pending', 'Test Street, Saddar, Karachi');

-- Step B: Insert a temporary line item for this test order
INSERT INTO `Order_Items` (`order_item_id`, `order_id`, `item_id`, `quantity`, `unit_price`)
VALUES (999, 999, 5, 1, 450.00);

-- Step C: Delete the temporary line item
DELETE FROM `Order_Items`
WHERE `order_id` = 999 AND `item_id` = 5;

-- Step D: Delete the temporary order header
DELETE FROM `Orders`
WHERE `order_id` = 999;

-- Step E: Rollback guarantees original sample orders (like Order #6) are preserved
ROLLBACK;

-- =============================================================================
-- 6. JOINS: INNER JOIN & LEFT JOIN
-- Combines related rows from multiple tables.
-- =============================================================================

-- 6.1 INNER JOIN: Display each Pakistani menu item along with its category name
-- (Backend: GET /api/menu)
SELECT 
    m.`item_id`,
    m.`name` AS `item_name`,
    c.`category_name`,
    m.`price`,
    m.`availability`
FROM `Menu_Items` m
INNER JOIN `Categories` c 
    ON m.`category_id` = c.`category_id`;

-- 6.2 INNER JOIN: Detailed Order Receipt (User info + Order + Address + Line details in PKR)
-- (Backend: GET /api/orders/:id)
SELECT 
    o.`order_id`,
    o.`order_date`,
    u.`name` AS `customer_name`,
    u.`phone` AS `customer_phone`,
    o.`delivery_address`,
    m.`name` AS `dish_name`,
    oi.`quantity`,
    oi.`unit_price`,
    (oi.`quantity` * oi.`unit_price`) AS `item_subtotal`,
    o.`status`
FROM `Orders` o
INNER JOIN `Users` u 
    ON o.`user_id` = u.`user_id`
INNER JOIN `Order_Items` oi 
    ON o.`order_id` = oi.`order_id`
INNER JOIN `Menu_Items` m 
    ON oi.`item_id` = m.`item_id`
WHERE o.`order_id` = 1;

-- 6.3 LEFT JOIN: Show all registered customers and their order counts
-- (Includes Pakistani customers like Hamza Sheikh who have 0 orders)
SELECT 
    u.`user_id`,
    u.`name` AS `customer_name`,
    u.`email`,
    COUNT(o.`order_id`) AS `total_orders_placed`
FROM `Users` u
LEFT JOIN `Orders` o 
    ON u.`user_id` = o.`user_id`
WHERE u.`role` = 'customer'
GROUP BY u.`user_id`, u.`name`, u.`email`;

-- 6.4 LEFT JOIN: Show all food categories and the count of dishes in each
SELECT 
    c.`category_id`,
    c.`category_name`,
    COUNT(m.`item_id`) AS `total_dishes`
FROM `Categories` c
LEFT JOIN `Menu_Items` m 
    ON c.`category_id` = m.`category_id`
GROUP BY c.`category_id`, c.`category_name`;

-- =============================================================================
-- 7. AGGREGATE FUNCTIONS: COUNT, SUM, AVG
-- Calculates summary values across rows in PKR (for Admin Dashboard statistics).
-- =============================================================================

-- 7.1 COUNT: Total number of registered customers
SELECT COUNT(*) AS `total_customers`
FROM `Users`
WHERE `role` = 'customer';

-- 7.2 SUM: Total revenue collected from completed (Delivered) orders in PKR
SELECT SUM(`total_amount`) AS `total_revenue_pkr`
FROM `Orders`
WHERE `status` = 'Delivered';

-- 7.3 AVG: Average price of dishes on the menu in PKR
SELECT ROUND(AVG(`price`), 2) AS `average_dish_price_pkr`
FROM `Menu_Items`;

-- 7.4 Dashboard Summary: Combined statistics in one query
SELECT 
    COUNT(`order_id`) AS `total_delivered_orders`,
    SUM(`total_amount`) AS `gross_revenue_pkr`,
    ROUND(AVG(`total_amount`), 2) AS `average_order_value_pkr`
FROM `Orders`
WHERE `status` = 'Delivered';

-- =============================================================================
-- 8. GROUP BY & HAVING
-- Groups rows by a column and filters the aggregated groups.
-- =============================================================================

-- 8.1 GROUP BY & HAVING: Find food categories where average item price exceeds Rs. 500.00
SELECT 
    c.`category_name`,
    COUNT(m.`item_id`) AS `dish_count`,
    ROUND(AVG(m.`price`), 2) AS `avg_price_pkr`
FROM `Categories` c
INNER JOIN `Menu_Items` m 
    ON c.`category_id` = m.`category_id`
GROUP BY c.`category_id`, c.`category_name`
HAVING AVG(m.`price`) > 500.00;

-- 8.2 GROUP BY & HAVING: Customer spending calculated using ONLY Delivered orders
-- Finds customers whose total spending on Delivered orders exceeds Rs. 1,000.00
SELECT 
    u.`user_id`,
    u.`name` AS `customer_name`,
    COUNT(o.`order_id`) AS `delivered_order_count`,
    SUM(o.`total_amount`) AS `total_spent_pkr`
FROM `Users` u
INNER JOIN `Orders` o 
    ON u.`user_id` = o.`user_id`
WHERE o.`status` = 'Delivered'
GROUP BY u.`user_id`, u.`name`
HAVING SUM(o.`total_amount`) > 1000.00;

-- =============================================================================
-- 9. ORDER BY & LIMIT
-- Sorts results and restricts the number of returned rows.
-- =============================================================================

-- 9.1 ORDER BY & LIMIT: Top 5 most premium dishes on the menu
SELECT `item_id`, `name`, `price`
FROM `Menu_Items`
ORDER BY `price` DESC
LIMIT 5;

-- 9.2 ORDER BY & LIMIT: Recent orders list for Admin Dashboard
SELECT `order_id`, `user_id`, `order_date`, `total_amount`, `status`, `delivery_address`
FROM `Orders`
ORDER BY `order_date` DESC
LIMIT 10;

-- =============================================================================
-- 10. TRANSACTIONS: START TRANSACTION, COMMIT, ROLLBACK
-- Ensures ACID compliance during multi-table checkout operations.
-- =============================================================================

-- 10.1 SUCCESSFUL TRANSACTION (Customer checkout with Pakistani dishes)
-- Customer Ali Raza (user_id = 3) orders:
--   1x Chicken Karahi Full @ Rs. 1,400.00
--   2x Desi Doodh Patti Chai @ Rs. 150.00 each (Rs. 300.00)
-- Total = Rs. 1,700.00
START TRANSACTION;

-- Step A: Insert order header with Islamabad delivery address
INSERT INTO `Orders` (`user_id`, `order_date`, `total_amount`, `status`, `delivery_address`)
VALUES (3, NOW(), 1700.00, 'Pending', 'Flat 12-B, Sector F-7/2, Islamabad');

-- Step B: Get the auto-generated order_id for the current session
SET @new_order_id = LAST_INSERT_ID();

-- Step C: Insert first order line item (1x Chicken Karahi Full @ Rs. 1,400.00)
INSERT INTO `Order_Items` (`order_id`, `item_id`, `quantity`, `unit_price`)
VALUES (@new_order_id, 9, 1, 1400.00);

-- Step D: Insert second order line item (2x Desi Doodh Patti Chai @ Rs. 150.00)
INSERT INTO `Order_Items` (`order_id`, `item_id`, `quantity`, `unit_price`)
VALUES (@new_order_id, 18, 2, 150.00);

-- Step E: Permanently commit all changes to the database
COMMIT;

-- -----------------------------------------------------------------------------
-- 10.2 ROLLBACK TRANSACTION (Simulating checkout cancellation or inventory failure)
-- If a validation fails (e.g., payment error or Reshmi Kabab item 4 is out of stock),
-- ROLLBACK completely undoes all statements back to START TRANSACTION.
-- -----------------------------------------------------------------------------
START TRANSACTION;

-- Step A: Insert order header for customer Muhammad Usman (user_id = 4)
INSERT INTO `Orders` (`user_id`, `order_date`, `total_amount`, `status`, `delivery_address`)
VALUES (4, NOW(), 520.00, 'Pending', 'House 18, Street 4, DHA Phase 5, Lahore');

SET @cancelled_order_id = LAST_INSERT_ID();

-- Step B: Kitchen check indicates Item 4 (Reshmi Kabab) is unavailable!
-- Roll back the transaction completely:
ROLLBACK;

-- Verification query: Confirms the order was never saved
-- SELECT * FROM `Orders` WHERE `order_id` = @cancelled_order_id;
