/**
 * Authentic Pakistani Food Images and Category Icons Mapping
 * Curated high-resolution food photography for authentic Pakistani dishes.
 */

export const CATEGORY_ICONS = {
  'BBQ': '🍢',
  'Biryani & Rice': '🍚',
  'Karahi & Handi': '🍲',
  'Fast Food': '🍔',
  'Desserts': '🍮',
  'Drinks': '🧋',
  'Default': '🍽️',
};

export const getCategoryIcon = (categoryName) => {
  return CATEGORY_ICONS[categoryName] || CATEGORY_ICONS['Default'];
};

export const DISH_IMAGES = {
  // BBQ
  'Beef Seekh Kabab': 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
  'Chicken Tikka': 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=80',
  'Chicken Malai Boti': 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80',
  'Reshmi Kabab': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80',

  // Biryani & Rice
  'Special Chicken Biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
  'Beef Nalli Biryani': 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
  'Matka Mutton Biryani': 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=80',
  'Zeera Rice': 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=800&auto=format&fit=crop&q=80',

  // Karahi & Handi
  'Chicken Karahi (Full)': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
  'Boneless Chicken Handi': 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80',
  'Mutton White Karahi': 'https://images.unsplash.com/photo-1545247181-516773cae754?w=800&auto=format&fit=crop&q=80',

  // Fast Food
  'Crispy Zinger Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
  'Chicken Paratha Roll': 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
  'Loaded Masala Fries': 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=800&auto=format&fit=crop&q=80',

  // Desserts
  'Shahi Gulab Jamun (2 pcs)': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
  'Zafrani Kheer': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
  'Gajar Ka Halwa': 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800&auto=format&fit=crop&q=80',
  'Shahi Ras Malai': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',

  // Drinks
  'Desi Doodh Patti Chai': 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&auto=format&fit=crop&q=80',
  'Sweet Mango Lassi': 'https://images.unsplash.com/photo-1546173159-315724a31696?w=800&auto=format&fit=crop&q=80',
  'Fresh Lime 7Up': 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop&q=80',
  'Mineral Water (Large)': 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&auto=format&fit=crop&q=80',
};

export const getDishImage = (dishName) => {
  return DISH_IMAGES[dishName] || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=80';
};
