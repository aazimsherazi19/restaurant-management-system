/**
 * Desi Zaika Restaurant - Synchronized Sample Data (PKR)
 * Exactly mirrors database_revised/sample_data.sql
 */

export const INITIAL_CATEGORIES = [
  { category_id: 1, category_name: 'BBQ' },
  { category_id: 2, category_name: 'Biryani & Rice' },
  { category_id: 3, category_name: 'Karahi & Handi' },
  { category_id: 4, category_name: 'Fast Food' },
  { category_id: 5, category_name: 'Desserts' },
  { category_id: 6, category_name: 'Drinks' },
];

export const INITIAL_MENU_ITEMS = [
  // BBQ
  {
    item_id: 1,
    category_id: 1,
    name: 'Beef Seekh Kabab',
    description: 'Four juicy char-grilled minced beef skewers infused with herbs, coriander, and garam masala.',
    price: 480.00,
    availability: true,
  },
  {
    item_id: 2,
    category_id: 1,
    name: 'Chicken Tikka',
    description: 'Traditional quarter chicken piece marinated in yogurt and red spices, char-grilled to perfection.',
    price: 380.00,
    availability: true,
  },
  {
    item_id: 3,
    category_id: 1,
    name: 'Chicken Malai Boti',
    description: 'Melt-in-mouth boneless chicken cubes marinated in rich fresh cream, cheese, and mild spices.',
    price: 650.00,
    availability: true,
  },
  {
    item_id: 4,
    category_id: 1,
    name: 'Reshmi Kabab',
    description: 'Delicate minced chicken skewers blended with butter, cream, and roasted gram flour.',
    price: 520.00,
    availability: false,
  },

  // Biryani & Rice
  {
    item_id: 5,
    category_id: 2,
    name: 'Special Chicken Biryani',
    description: 'Aromatic aged basmati rice layered with spiced chicken, golden potatoes, and saffron essence.',
    price: 450.00,
    availability: true,
  },
  {
    item_id: 6,
    category_id: 2,
    name: 'Beef Nalli Biryani',
    description: 'Rich Karachi style spiced biryani topped with tender beef shank and braised bone marrow.',
    price: 680.00,
    availability: true,
  },
  {
    item_id: 7,
    category_id: 2,
    name: 'Matka Mutton Biryani',
    description: 'Slow-cooked mutton biryani prepared with kewra water and herbs, sealed in an earthen clay pot.',
    price: 850.00,
    availability: true,
  },
  {
    item_id: 8,
    category_id: 2,
    name: 'Zeera Rice',
    description: 'Fragrant steamed long-grain basmati rice tempered with roasted cumin seeds and desi ghee.',
    price: 250.00,
    availability: true,
  },

  // Karahi & Handi
  {
    item_id: 9,
    category_id: 3,
    name: 'Chicken Karahi (Full)',
    description: 'Classic Shinwari-style chicken cooked in an iron wok with ripe tomatoes, ginger, and green chilies.',
    price: 1400.00,
    availability: true,
  },
  {
    item_id: 10,
    category_id: 3,
    name: 'Boneless Chicken Handi',
    description: 'Tender boneless chicken cubes simmered in a velvety, buttery cashew and tomato gravy.',
    price: 950.00,
    availability: true,
  },
  {
    item_id: 11,
    category_id: 3,
    name: 'Mutton White Karahi',
    description: 'Tender succulent mutton pieces prepared in thick curd, heavy cream, white pepper, and green chilies.',
    price: 1200.00,
    availability: true,
  },

  // Fast Food
  {
    item_id: 12,
    category_id: 4,
    name: 'Crispy Zinger Burger',
    description: 'Crispy golden fried chicken breast fillet topped with iceberg lettuce and garlic mayo in sesame bun.',
    price: 420.00,
    availability: true,
  },
  {
    item_id: 13,
    category_id: 4,
    name: 'Chicken Paratha Roll',
    description: 'Smoky grilled chicken boti rolled in a flaky crispy paratha with spicy green imli chutney and onions.',
    price: 280.00,
    availability: true,
  },
  {
    item_id: 14,
    category_id: 4,
    name: 'Loaded Masala Fries',
    description: 'Crispy potato fries dusted with zesty chaat masala, jalapeños, and drizzled with melted cheese sauce.',
    price: 220.00,
    availability: true,
  },

  // Desserts
  {
    item_id: 15,
    category_id: 5,
    name: 'Shahi Gulab Jamun (2 pcs)',
    description: 'Warm golden fried milk dumplings immersed in cardamom, saffron, and rose-flavored sugar syrup.',
    price: 180.00,
    availability: true,
  },
  {
    item_id: 16,
    category_id: 5,
    name: 'Zafrani Kheer',
    description: 'Traditional slow-simmered rice pudding enriched with whole buffalo milk, saffron, and sliced pistachios.',
    price: 220.00,
    availability: true,
  },
  {
    item_id: 17,
    category_id: 5,
    name: 'Gajar Ka Halwa',
    description: 'Winter delicacy made with slow-roasted seasonal red carrots, pure desi ghee, khoya, and dry fruits.',
    price: 260.00,
    availability: true,
  },

  // Drinks
  {
    item_id: 18,
    category_id: 6,
    name: 'Desi Doodh Patti Chai',
    description: 'Rich and strong aromatic Karak tea slow-boiled with pure full-cream milk and crushed green cardamom.',
    price: 150.00,
    availability: true,
  },
  {
    item_id: 19,
    category_id: 6,
    name: 'Sweet Mango Lassi',
    description: 'Thick chilled yogurt smoothie blended with sweet Pakistani Chaunsa mango pulp and crushed ice.',
    price: 240.00,
    availability: true,
  },
  {
    item_id: 20,
    category_id: 6,
    name: 'Fresh Lime 7Up',
    description: 'Chilled sparkling 7Up soda infused with freshly squeezed Pakistani lemons, mint, and black salt.',
    price: 160.00,
    availability: true,
  },
  {
    item_id: 21,
    category_id: 6,
    name: 'Mineral Water (Large)',
    description: 'Chilled 1.5L bottled pure natural spring mineral water.',
    price: 100.00,
    availability: true,
  },
];

export const INITIAL_ORDERS = [
  {
    order_id: 1,
    user_id: 2,
    customer_name: 'Ahmed Khan',
    customer_phone: '+92-300-1234567',
    order_date: '2026-11-10 13:30:00',
    total_amount: 1380.00,
    status: 'Delivered',
    delivery_address: 'House 42, Block 5, Gulshan-e-Iqbal, Karachi',
    items: [
      { name: 'Special Chicken Biryani', quantity: 2, unit_price: 450.00 },
      { name: 'Desi Doodh Patti Chai', quantity: 2, unit_price: 150.00 },
      { name: 'Shahi Gulab Jamun (2 pcs)', quantity: 1, unit_price: 180.00 },
    ],
  },
  {
    order_id: 2,
    user_id: 3,
    customer_name: 'Ali Raza',
    customer_phone: '+92-321-7654321',
    order_date: '2026-11-11 20:15:00',
    total_amount: 2200.00,
    status: 'Delivered',
    delivery_address: 'Flat 12-B, Sector F-7/2, Islamabad',
    items: [
      { name: 'Chicken Karahi (Full)', quantity: 1, unit_price: 1400.00 },
      { name: 'Beef Seekh Kabab', quantity: 1, unit_price: 480.00 },
      { name: 'Fresh Lime 7Up', quantity: 2, unit_price: 160.00 },
    ],
  },
  {
    order_id: 3,
    user_id: 4,
    customer_name: 'Muhammad Usman',
    customer_phone: '+92-333-4567890',
    order_date: '2026-11-12 21:00:00',
    total_amount: 1930.00,
    status: 'Preparing',
    delivery_address: 'House 18, Street 4, DHA Phase 5, Lahore',
    items: [
      { name: 'Boneless Chicken Handi', quantity: 1, unit_price: 950.00 },
      { name: 'Zeera Rice', quantity: 2, unit_price: 250.00 },
      { name: 'Sweet Mango Lassi', quantity: 2, unit_price: 240.00 },
    ],
  },
  {
    order_id: 4,
    user_id: 5,
    customer_name: 'Ayesha Malik',
    customer_phone: '+92-345-6789012',
    order_date: '2026-11-13 14:20:00',
    total_amount: 1620.00,
    status: 'Ready',
    delivery_address: 'Apartment 304, Bahria Town Phase 7, Rawalpindi',
    items: [
      { name: 'Crispy Zinger Burger', quantity: 2, unit_price: 420.00 },
      { name: 'Chicken Paratha Roll', quantity: 2, unit_price: 280.00 },
      { name: 'Loaded Masala Fries', quantity: 1, unit_price: 220.00 },
    ],
  },
  {
    order_id: 5,
    user_id: 6,
    customer_name: 'Fatima Ahmed',
    customer_phone: '+92-312-3456789',
    order_date: '2026-11-13 19:45:00',
    total_amount: 1550.00,
    status: 'Pending',
    delivery_address: 'House 85, Cavalry Ground, Lahore Cantt, Lahore',
    items: [
      { name: 'Beef Nalli Biryani', quantity: 1, unit_price: 680.00 },
      { name: 'Chicken Malai Boti', quantity: 1, unit_price: 650.00 },
      { name: 'Zafrani Kheer', quantity: 1, unit_price: 220.00 },
    ],
  },
  {
    order_id: 6,
    user_id: 2,
    customer_name: 'Ahmed Khan',
    customer_phone: '+92-300-1234567',
    order_date: '2026-11-14 00:30:00',
    total_amount: 950.00,
    status: 'Cancelled',
    delivery_address: 'House 42, Block 5, Gulshan-e-Iqbal, Karachi',
    items: [
      { name: 'Matka Mutton Biryani', quantity: 1, unit_price: 850.00 },
      { name: 'Mineral Water (Large)', quantity: 1, unit_price: 100.00 },
    ],
  },
];

export const TEST_USERS = [
  {
    user_id: 1,
    name: 'Tariq Mehmood',
    email: 'admin@desizaika.pk',
    role: 'admin',
    phone: '+92-300-1122334',
    city: 'Lahore',
  },
  {
    user_id: 2,
    name: 'Ahmed Khan',
    email: 'ahmed.khan@example.com',
    role: 'customer',
    phone: '+92-300-1234567',
    city: 'Karachi',
    address: 'House 42, Block 5, Gulshan-e-Iqbal, Karachi',
  },
  {
    user_id: 3,
    name: 'Ali Raza',
    email: 'ali.raza@example.com',
    role: 'customer',
    phone: '+92-321-7654321',
    city: 'Islamabad',
    address: 'Flat 12-B, Sector F-7/2, Islamabad',
  },
];
