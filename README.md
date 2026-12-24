# Desi Zaika Restaurant Management System (DBMS Semester Project)

A complete, full-stack **Restaurant Management System** designed for a University Database Management Systems (DBMS) semester course. Built with a normalized **MySQL** database (`restaurant_db`), **Node.js + Express** REST API backend, and **React + Vite + Tailwind CSS** frontend.

All pricing, menus, customer profiles, and addresses are tailored to an authentic **Pakistani restaurant context** with financial calculations in **Pakistani Rupees (PKR / Rs.)**.

---

## 🏛️ Project Architecture

```
Restaurant management system/
├── Database/
│   ├── schema.sql        # 3NF relational schema (5 InnoDB tables, constraints, foreign keys)
│   ├── sample_data.sql   # Realistic Pakistani sample data with valid bcrypt password hashes
│   └── queries.sql       # Academic SQL demonstrations (JOINs, Aggregates, Transactions, 3NF queries)
├── Backend/
│   ├── config/           # MySQL connection pool (mysql2/promise)
│   ├── controllers/      # Business logic & SQL query execution (Auth, Category, Menu, Order, Dashboard)
│   ├── middleware/       # JWT auth token protection & admin role verification
│   ├── routes/           # Express REST API routes (/api/auth, /api/categories, /api/menu, /api/orders, /api/dashboard)
│   ├── utils/            # JWT signing & standardized API response helpers
│   ├── server.js         # Backend server entry point (Port 5000)
│   ├── package.json      # Backend dependencies
│   └── .env              # Backend environment variables
└── Frontend/
    ├── src/
    │   ├── api/          # Axios API services integrated with backend endpoints
    │   ├── components/   # Common, Customer, and Admin UI components
    │   ├── context/      # AuthContext (JWT) and CartContext (PKR pricing)
    │   ├── layouts/      # CustomerLayout and AdminLayout
    │   ├── pages/        # Customer, Admin, and Authentication pages
    │   ├── routes/       # ProtectedRoute and AdminRoute guards
    │   ├── utils/        # PKR currency formatting & Pakistani dish image mappings
    │   ├── App.jsx       # React Router DOM routing configuration
    │   └── main.jsx      # App root with Context providers
    ├── package.json      # Frontend dependencies
    └── vite.config.js    # Vite build configuration
```

---

## 🗄️ Relational Database Design (Exactly 5 Tables in 3NF)

1. **`Users`**: Stores admins and customers with unique emails and secure bcrypt password hashes.
   - `user_id` (PK, INT AUTO_INCREMENT)
   - `name` (VARCHAR)
   - `email` (VARCHAR, UNIQUE)
   - `password` (VARCHAR, bcrypt hash)
   - `role` (ENUM: `'admin'`, `'customer'`)
   - `phone` (VARCHAR)
   - `created_at` (TIMESTAMP)

2. **`Categories`**: Food & beverage catalog divisions.
   - `category_id` (PK, INT AUTO_INCREMENT)
   - `category_name` (VARCHAR, UNIQUE)
   - `created_at` (TIMESTAMP)

3. **`Menu_Items`**: Authentic Pakistani dishes and beverages.
   - `item_id` (PK, INT AUTO_INCREMENT)
   - `category_id` (FK referencing `Categories.category_id`)
   - `name` (VARCHAR)
   - `description` (TEXT)
   - `price` (DECIMAL(10,2) in PKR)
   - `availability` (BOOLEAN)
   - `created_at` (TIMESTAMP)

4. **`Orders`**: Customer order headers.
   - `order_id` (PK, INT AUTO_INCREMENT)
   - `user_id` (FK referencing `Users.user_id`)
   - `order_date` (DATETIME)
   - `total_amount` (DECIMAL(10,2) in PKR)
   - `status` (ENUM: `'Pending'`, `'Preparing'`, `'Ready'`, `'Delivered'`, `'Cancelled'`)
   - `delivery_address` (VARCHAR)

5. **`Order_Items`**: Line items preserving historic prices at time of order.
   - `order_item_id` (PK, INT AUTO_INCREMENT)
   - `order_id` (FK referencing `Orders.order_id` ON DELETE CASCADE)
   - `item_id` (FK referencing `Menu_Items.item_id`)
   - `quantity` (INT)
   - `unit_price` (DECIMAL(10,2) in PKR)

---

## 🔑 Demo Credentials (with Verified bcrypt Hashes)

Both accounts can be used to log in or autofilled via one-click buttons on the `/login` page:

| Role | Name | Email | Password | Phone |
|---|---|---|---|---|
| **Admin** | Tariq Mehmood | `admin@desizaika.pk` | `admin123` | `+92-300-9876543` |
| **Customer** | Ahmed Khan | `ahmed.khan@example.com` | `password123` | `+92-300-1234567` |
| **Customer** | Fatima Ali | `fatima.ali@example.com` | `password123` | `+92-301-2345678` |

---

## 🚀 Running the Complete Project

### Step 1: Initialize MySQL Database
Make sure MySQL server is running (e.g. via XAMPP, WampServer, or native MySQL):
```bash
mysql -u root -p < Database/schema.sql
mysql -u root -p restaurant_db < Database/sample_data.sql
```

### Step 2: Configure & Start Backend
1. Open `Backend/.env` and update your MySQL password:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=restaurant_db
   DB_PORT=3306
   JWT_SECRET=desi_zaika_jwt_secret_university_project_2026
   JWT_EXPIRE=7d
   ```
2. Install dependencies & run backend:
   ```bash
   cd Backend
   npm install
   npm run dev
   ```
   Backend will run on **`http://localhost:5000`**.

### Step 3: Start Frontend
1. Open a new terminal:
   ```bash
   cd Frontend
   npm install
   npm run dev
   ```
2. Open your browser at **`http://localhost:5173`**.

---

## 🌟 University Evaluation Highlights

1. **No ORM Used**: All database communication in Node.js uses raw, prepared SQL statements via `mysql2/promise` with parameterized inputs (`?`) to prevent SQL injection.
2. **ACID Transactions**: Checkout executes inside a MySQL transaction (`START TRANSACTION`, line-item verification, order insertion, line-item insertion, `COMMIT`, and `ROLLBACK` on error).
3. **Referential Integrity**: Categories and Menu items cannot be deleted if referenced by orders, protecting historic reporting.
4. **Normalized up to 3NF**: Zero transitive dependencies, atomic fields, foreign key relationships.
5. **Real-world Pakistani Context**: Karachi, Lahore, Islamabad, Rawalpindi delivery addresses, authentic Pakistani dishes (Biryanis, Karahis, Tikka, Kebabs, Lassi), and all amounts in PKR.
