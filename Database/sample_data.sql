-- =============================================================================
-- Database: restaurant_db
-- Restaurant Identity: Desi Zaika Restaurant (Pakistani Cuisine)
-- File: sample_data.sql
-- Currency: PKR (Pakistani Rupees - values stored as clean numeric DECIMALs)
--
-- TEST LOGIN CREDENTIALS:
-- -----------------------------------------------------------------------------
-- Role       | Name            | Email                  | Password    | Status
-- -----------------------------------------------------------------------------
-- Admin      | Tariq Mehmood   | admin@desizaika.pk     | admin123    | Active Admin
-- Customer 1 | Ahmed Khan      | ahmed.khan@example.com | password123 | Active (2 orders, Karachi)
-- Customer 2 | Ali Raza        | ali.raza@example.com   | password123 | Active (1 order, Islamabad)
-- Customer 3 | Muhammad Usman  | usman.m@example.com    | password123 | Active (1 order, Lahore)
-- Customer 4 | Ayesha Malik    | ayesha.malik@example.com| password123| Active (1 order, Rawalpindi)
-- Customer 5 | Fatima Ahmed    | fatima.a@example.com   | password123 | Active (1 order, Lahore)
-- Customer 6 | Hamza Sheikh    | hamza.sheikh@example.com| password123| Active (0 orders - for LEFT JOIN tests)
-- =============================================================================

USE `restaurant_db`;

-- -----------------------------------------------------------------------------
-- 1. Insert Users (1 Admin, 6 Customers)
-- Hashes below are valid bcrypt hashes compatible with Node.js bcrypt / bcryptjs:
--   admin123    -> $2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2
--   password123 -> $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
-- -----------------------------------------------------------------------------
INSERT INTO `Users` (`user_id`, `name`, `email`, `password`, `role`, `phone`) VALUES
(1, 'Tariq Mehmood',  'admin@desizaika.pk',       '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', 'admin',    '+92-300-1122334'),
(2, 'Ahmed Khan',     'ahmed.khan@example.com',   '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'customer', '+92-300-1234567'),
(3, 'Ali Raza',       'ali.raza@example.com',     '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'customer', '+92-321-7654321'),
(4, 'Muhammad Usman', 'usman.m@example.com',      '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'customer', '+92-333-4567890'),
(5, 'Ayesha Malik',   'ayesha.malik@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'customer', '+92-345-6789012'),
(6, 'Fatima Ahmed',   'fatima.a@example.com',     '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'customer', '+92-312-3456789'),
(7, 'Hamza Sheikh',   'hamza.sheikh@example.com', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'customer', '+92-331-9876543');

-- -----------------------------------------------------------------------------
-- 2. Insert Categories (6 Authentic Pakistani Food & Beverage Categories)
-- -----------------------------------------------------------------------------
INSERT INTO `Categories` (`category_id`, `category_name`) VALUES
(1, 'BBQ'),
(2, 'Biryani & Rice'),
(3, 'Karahi & Handi'),
(4, 'Fast Food'),
(5, 'Desserts'),
(6, 'Drinks');

-- -----------------------------------------------------------------------------
-- 3. Insert Menu Items (21 authentic Pakistani dishes with PKR prices)
-- -----------------------------------------------------------------------------
INSERT INTO `Menu_Items` (`item_id`, `category_id`, `name`, `description`, `price`, `availability`) VALUES
-- BBQ (Category 1)
(1,  1, 'Beef Seekh Kabab',        'Four juicy char-grilled minced beef skewers infused with herbs, coriander, and garam masala.', 480.00,  TRUE),
(2,  1, 'Chicken Tikka',           'Traditional quarter chicken piece marinated in yogurt and red spices, char-grilled to perfection.', 380.00, TRUE),
(3,  1, 'Chicken Malai Boti',      'Melt-in-mouth boneless chicken cubes marinated in rich fresh cream, cheese, and mild spices.', 650.00,  TRUE),
(4,  1, 'Reshmi Kabab',            'Delicate minced chicken skewers blended with butter, cream, and roasted gram flour.',          520.00,  FALSE),

-- Biryani & Rice (Category 2)
(5,  2, 'Special Chicken Biryani', 'Aromatic aged basmati rice layered with spiced chicken, golden potatoes, and saffron essence.', 450.00,  TRUE),
(6,  2, 'Beef Nalli Biryani',      'Rich Karachi style spiced biryani topped with tender beef shank and braised bone marrow.',      680.00,  TRUE),
(7,  2, 'Matka Mutton Biryani',    'Slow-cooked mutton biryani prepared with kewra water and herbs, sealed in an earthen clay pot.', 850.00,  TRUE),
(8,  2, 'Zeera Rice',              'Fragrant steamed long-grain basmati rice tempered with roasted cumin seeds and desi ghee.',      250.00,  TRUE),

-- Karahi & Handi (Category 3)
(9,  3, 'Chicken Karahi (Full)',   'Classic Shinwari-style chicken cooked in an iron wok with ripe tomatoes, ginger, and green chilies.', 1400.00, TRUE),
(10, 3, 'Boneless Chicken Handi',  'Tender boneless chicken cubes simmered in a velvety, buttery cashew and tomato gravy.',               950.00,  TRUE),
(11, 3, 'Mutton White Karahi',     'Tender succulent mutton pieces prepared in thick curd, heavy cream, white pepper, and green chilies.',1200.00, TRUE),

-- Fast Food (Category 4)
(12, 4, 'Crispy Zinger Burger',    'Crispy golden fried chicken breast fillet topped with iceberg lettuce and garlic mayo in sesame bun.', 420.00,  TRUE),
(13, 4, 'Chicken Paratha Roll',    'Smoky grilled chicken boti rolled in a flaky crispy paratha with spicy green imli chutney and onions.', 280.00, TRUE),
(14, 4, 'Loaded Masala Fries',     'Crispy potato fries dusted with zesty chaat masala, jalapeños, and drizzled with melted cheese sauce.', 220.00, TRUE),

-- Desserts (Category 5)
(15, 5, 'Shahi Gulab Jamun (2 pcs)','Warm golden fried milk dumplings immersed in cardamom, saffron, and rose-flavored sugar syrup.',    180.00,  TRUE),
(16, 5, 'Zafrani Kheer',           'Traditional slow-simmered rice pudding enriched with whole buffalo milk, saffron, and sliced pistachios.', 220.00, TRUE),
(17, 5, 'Gajar Ka Halwa',          'Winter delicacy made with slow-roasted seasonal red carrots, pure desi ghee, khoya, and dry fruits.', 260.00,  TRUE),

-- Drinks (Category 6)
(18, 6, 'Desi Doodh Patti Chai',   'Rich and strong aromatic Karak tea slow-boiled with pure full-cream milk and crushed green cardamom.', 150.00, TRUE),
(19, 6, 'Sweet Mango Lassi',       'Thick chilled yogurt smoothie blended with sweet Pakistani Chaunsa mango pulp and crushed ice.',       240.00,  TRUE),
(20, 6, 'Fresh Lime 7Up',          'Chilled sparkling 7Up soda infused with freshly squeezed Pakistani lemons, mint, and black salt.',    160.00,  TRUE),
(21, 6, 'Mineral Water (Large)',   'Chilled 1.5L bottled pure natural spring mineral water.',                                              100.00,  TRUE);

-- -----------------------------------------------------------------------------
-- 4. Insert Orders (6 Orders across Pakistani cities with realistic PKR totals)
-- -----------------------------------------------------------------------------
INSERT INTO `Orders` (`order_id`, `user_id`, `order_date`, `total_amount`, `status`, `delivery_address`) VALUES
(1, 2, '2026-11-10 13:30:00', 1380.00, 'Delivered', 'House 42, Block 5, Gulshan-e-Iqbal, Karachi'),
(2, 3, '2026-11-11 20:15:00', 2200.00, 'Delivered', 'Flat 12-B, Sector F-7/2, Islamabad'),
(3, 4, '2026-11-12 21:00:00', 1930.00, 'Preparing', 'House 18, Street 4, DHA Phase 5, Lahore'),
(4, 5, '2026-11-13 14:20:00', 1620.00, 'Ready',     'Apartment 304, Bahria Town Phase 7, Rawalpindi'),
(5, 6, '2026-11-13 19:45:00', 1550.00, 'Pending',   'House 85, Cavalry Ground, Lahore Cantt, Lahore'),
(6, 2, '2026-11-14 00:30:00',  950.00, 'Cancelled', 'House 42, Block 5, Gulshan-e-Iqbal, Karachi');

-- -----------------------------------------------------------------------------
-- 5. Insert Order Items
-- Verification: SUM(quantity * unit_price) matches each order's total_amount.
-- -----------------------------------------------------------------------------
INSERT INTO `Order_Items` (`order_item_id`, `order_id`, `item_id`, `quantity`, `unit_price`) VALUES
-- Order 1 Items (2x Biryani @ 450 + 2x Doodh Patti @ 150 + 1x Gulab Jamun @ 180 = Rs. 1380.00)
(1,  1, 5,  2, 450.00), -- 2x Special Chicken Biryani (900.00)
(2,  1, 18, 2, 150.00), -- 2x Desi Doodh Patti Chai (300.00)
(3,  1, 15, 1, 180.00), -- 1x Shahi Gulab Jamun (180.00)

-- Order 2 Items (1x Karahi @ 1400 + 1x Seekh Kabab @ 480 + 2x Fresh Lime @ 160 = Rs. 2200.00)
(4,  2, 9,  1, 1400.00),-- 1x Chicken Karahi Full (1400.00)
(5,  2, 1,  1, 480.00), -- 1x Beef Seekh Kabab (480.00)
(6,  2, 20, 2, 160.00), -- 2x Fresh Lime 7Up (320.00)

-- Order 3 Items (1x Handi @ 950 + 2x Zeera Rice @ 250 + 2x Mango Lassi @ 240 = Rs. 1930.00)
(7,  3, 10, 1, 950.00), -- 1x Boneless Chicken Handi (950.00)
(8,  3, 8,  2, 250.00), -- 2x Zeera Rice (500.00)
(9,  3, 19, 2, 240.00), -- 2x Sweet Mango Lassi (480.00)

-- Order 4 Items (2x Zinger @ 420 + 2x Paratha Roll @ 280 + 1x Masala Fries @ 220 = Rs. 1620.00)
(10, 4, 12, 2, 420.00), -- 2x Crispy Zinger Burger (840.00)
(11, 4, 13, 2, 280.00), -- 2x Chicken Paratha Roll (560.00)
(12, 4, 14, 1, 220.00), -- 1x Loaded Masala Fries (220.00)

-- Order 5 Items (1x Beef Biryani @ 680 + 1x Malai Boti @ 650 + 1x Kheer @ 220 = Rs. 1550.00)
(13, 5, 6,  1, 680.00), -- 1x Beef Nalli Biryani (680.00)
(14, 5, 3,  1, 650.00), -- 1x Chicken Malai Boti (650.00)
(15, 5, 16, 1, 220.00), -- 1x Zafrani Kheer (220.00)

-- Order 6 Items (1x Mutton Biryani @ 850 + 1x Mineral Water @ 100 = Rs. 950.00)
(16, 6, 7,  1, 850.00), -- 1x Matka Mutton Biryani (850.00)
(17, 6, 21, 1, 100.00); -- 1x Mineral Water Large (100.00)
