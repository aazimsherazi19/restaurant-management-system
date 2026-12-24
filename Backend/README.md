# Desi Zaika Restaurant Management System – Backend API

Complete Node.js + Express.js REST API for the **Desi Zaika Restaurant Management System**, connected to MySQL (`restaurant_db`) using `mysql2/promise`.

Built specifically for a university-level DBMS semester project demonstrating relational database operations, ACID transactions, JWT authentication, role-based authorization, and real-time analytics in **Pakistani Rupees (PKR)**.

---

## 1. Project Architecture

```
Backend/
├── config/
│   └── db.js                 # MySQL connection pool (mysql2/promise)
├── controllers/
│   ├── authController.js      # Customer registration, login, profile
│   ├── categoryController.js  # Category CRUD operations
│   ├── menuController.js      # Menu item management & stock toggling
│   ├── orderController.js     # Transactional checkout & order management
│   └── dashboardController.js # Admin metrics & top-selling analytics
├── middleware/
│   ├── authMiddleware.js      # JWT verification & adminOnly guards
│   └── errorMiddleware.js     # 404 handler and central error response
├── routes/
│   ├── authRoutes.js          # /api/auth endpoints
│   ├── categoryRoutes.js      # /api/categories endpoints
│   ├── menuRoutes.js          # /api/menu endpoints
│   ├── orderRoutes.js         # /api/orders endpoints
│   └── dashboardRoutes.js     # /api/dashboard endpoints
├── utils/
│   ├── jwt.js                 # Token signing helper
│   └── responseHelper.js      # Uniform { success, message, data } response
├── .env                       # Local environment configuration
├── .env.example               # Example environment template
├── package.json               # Backend npm dependencies and scripts
├── server.js                  # Main server entry point
└── README.md                  # Comprehensive API documentation
```

---

## 2. Prerequisites & Dependencies

### Prerequisites:
- **Node.js** (v18 or higher recommended)
- **MySQL Server** (via MySQL Community Server, XAMPP, or WAMP) with `restaurant_db` imported.

### NPM Packages Used:
- `express`: Minimalist web framework for routing and middleware.
- `mysql2`: Fast MySQL driver with native `promise` support for `async/await`.
- `bcryptjs`: Secure password hashing compatible with existing seed hashes.
- `jsonwebtoken`: Stateless authentication with signed tokens.
- `cors`: Enables secure cross-origin requests from the React frontend.
- `dotenv`: Loads database and server configurations from `.env`.

---

## 3. Installation & Setup Instructions

### Step 1: Open the Backend Directory
```bash
cd "Backend"
```

### Step 2: Install Required Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env` (or use the preconfigured `.env` file):
```env
PORT=5000
NODE_ENV=development

# MySQL Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=restaurant_db
DB_PORT=3306

# JWT Authentication
JWT_SECRET=your_random_jwt_secret_here
JWT_EXPIRES_IN=1d

# Frontend Client URL
FRONTEND_URL=http://localhost:5173
```
*Note: If your MySQL password in XAMPP is blank, leave `DB_PASSWORD=` empty.*

### Step 4: Ensure MySQL Database is Ready
Make sure your MySQL database `restaurant_db` is imported with the latest schema and sample data:
```bash
# From project root:
mysql -u root -p < database_revised/schema.sql
mysql -u root -p < database_revised/sample_data.sql
```

### Step 5: Start the Server
```bash
# Production mode:
npm start

# Development mode (with live auto-reload):
npm run dev
```

You should see:
```text
=======================================================
✅ Connected to MySQL database: restaurant_db
🚀 Desi Zaika Backend Server Running on Port 5000
🌐 API Base URL: http://localhost:5000
💵 Currency: Pakistani Rupees (PKR)
=======================================================
```

---

## 4. Test Login Credentials

These credentials are pre-seeded in `sample_data.sql` with working bcrypt hashes:

| Role | Name | Email | Password | Phone |
| :--- | :--- | :--- | :--- | :--- |
| **Admin** | Tariq Mehmood | `admin@desizaika.pk` | `admin123` | `+92-300-1122334` |
| **Customer 1** | Ahmed Khan | `ahmed.khan@example.com` | `password123` | `+92-300-1234567` |
| **Customer 2** | Ali Raza | `ali.raza@example.com` | `password123` | `+92-321-7654321` |
| **Customer 3** | Muhammad Usman | `usman.m@example.com` | `password123` | `+92-333-4567890` |
| **Customer 4** | Ayesha Malik | `ayesha.malik@example.com` | `password123` | `+92-345-6789012` |
| **Customer 5** | Fatima Ahmed | `fatima.a@example.com` | `password123` | `+92-312-3456789` |
| **Customer 6** | Hamza Sheikh | `hamza.sheikh@example.com` | `password123` | `+92-331-9876543` |

---

## 5. API Endpoints Documentation

All response bodies follow a predictable standard structure:
```json
// Success Response:
{
  "success": true,
  "message": "Descriptive message",
  "data": { ... }
}

// Error Response:
{
  "success": false,
  "message": "Reason for error"
}
```

### A. Authentication Endpoints (`/api/auth`)

#### 1. Register Customer
- **Endpoint**: `POST /api/auth/register`
- **Access**: Public
- **Request Body**:
```json
{
  "name": "Bilal Tariq",
  "email": "bilal.t@example.com",
  "password": "password123",
  "phone": "+92-334-1122334"
}
```
- **Response** (`201 Created`):
```json
{
  "success": true,
  "message": "Registration successful. Welcome to Desi Zaika!",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
    "user": {
      "user_id": 8,
      "name": "Bilal Tariq",
      "email": "bilal.t@example.com",
      "role": "customer",
      "phone": "+92-334-1122334"
    }
  }
}
```

#### 2. User Login
- **Endpoint**: `POST /api/auth/login`
- **Access**: Public
- **Request Body**:
```json
{
  "email": "ahmed.khan@example.com",
  "password": "password123"
}
```
- **Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
    "user": {
      "user_id": 2,
      "name": "Ahmed Khan",
      "email": "ahmed.khan@example.com",
      "role": "customer",
      "phone": "+92-300-1234567"
    }
  }
}
```

#### 3. Get Current User Profile
- **Endpoint**: `GET /api/auth/me`
- **Access**: Private (Requires header: `Authorization: Bearer <TOKEN>`)

---

### B. Category Endpoints (`/api/categories`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/categories` | Public | List all categories with item count |
| **POST** | `/api/categories` | Admin | Create a new food category |
| **PUT** | `/api/categories/:id` | Admin | Update category name |
| **DELETE** | `/api/categories/:id` | Admin | Delete category (blocked if items exist) |

**Create Category Body:**
```json
{
  "category_name": "Tandoor & Breads"
}
```

---

### C. Menu Endpoints (`/api/menu`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/menu` | Public | Get all items with category names |
| **GET** | `/api/menu/:id` | Public | Get single dish by ID |
| **GET** | `/api/menu/category/:categoryId` | Public | Get dishes in a specific category |
| **POST** | `/api/menu` | Admin | Add new Pakistani dish |
| **PUT** | `/api/menu/:id` | Admin | Update dish details & price (PKR) |
| **PATCH** | `/api/menu/:id/availability` | Admin | Toggle In-Stock / Out-of-Stock |
| **DELETE** | `/api/menu/:id` | Admin | Delete item (protected by order history) |

**Add Menu Item Body:**
```json
{
  "category_id": 5,
  "name": "Shahi Ras Malai",
  "description": "Soft cottage cheese dumplings soaked in chilled saffron milk with crushed nuts.",
  "price": 250.00,
  "availability": true
}
```

---

### D. Order Endpoints (`/api/orders`)

#### 1. Customer Checkout (Multi-Item ACID Transaction)
- **Endpoint**: `POST /api/orders`
- **Access**: Private (Customer)
- **Header**: `Authorization: Bearer <TOKEN>`
- **Request Body**:
```json
{
  "delivery_address": "House 42, Block 5, Gulshan-e-Iqbal, Karachi",
  "items": [
    { "item_id": 5, "quantity": 2 },
    { "item_id": 18, "quantity": 2 },
    { "item_id": 15, "quantity": 1 }
  ]
}
```
- **How it Works**:
  1. Opens connection and begins transaction (`START TRANSACTION`).
  2. Queries `Menu_Items` for each item, verifies `availability = TRUE`, and pulls the real database price (ignores any client-tampered price).
  3. Computes grand total in PKR ($2 \times 450 + 2 \times 150 + 1 \times 180 = 1,380.00$).
  4. Inserts into `Orders` with customer ID and Pakistani delivery address.
  5. Inserts into `Order_Items` preserving historical `unit_price`.
  6. Commits transaction (`COMMIT`). If any item is invalid or out-of-stock, rolls back (`ROLLBACK`).

#### 2. Customer Order History
- **Endpoint**: `GET /api/orders/my-orders`
- **Access**: Private (Returns only current user's orders)

#### 3. Single Order Details
- **Endpoint**: `GET /api/orders/:id`
- **Access**: Private (Customer can view their own; Admin can view any)

#### 4. All Orders Queue (Admin)
- **Endpoint**: `GET /api/orders` (Optional filter: `?status=Pending`)
- **Access**: Private/Admin

#### 5. Update Order Status
- **Endpoint**: `PATCH /api/orders/:id/status`
- **Access**: Private/Admin
- **Request Body**:
```json
{
  "status": "Preparing"
}
```
*Allowed statuses: `Pending`, `Preparing`, `Ready`, `Delivered`, `Cancelled`.*

---

### E. Admin Dashboard Endpoints (`/api/dashboard`)

*All dashboard routes require Admin authentication (`Authorization: Bearer <ADMIN_TOKEN>`).*

#### 1. High-Level Metrics
- **Endpoint**: `GET /api/dashboard/stats`
- **Response**:
```json
{
  "success": true,
  "message": "Dashboard statistics retrieved successfully.",
  "data": {
    "total_customers": 6,
    "total_menu_items": 21,
    "available_menu_items": 20,
    "total_orders": 6,
    "pending_orders": 2,
    "delivered_orders": 2,
    "cancelled_orders": 1,
    "delivered_revenue_pkr": 3580.00,
    "average_order_value_pkr": 1790.00
  }
}
```

#### 2. Recent 5 Orders Queue
- **Endpoint**: `GET /api/dashboard/recent-orders`

#### 3. Top Selling Dishes Analytics
- **Endpoint**: `GET /api/dashboard/top-selling-items`
- **Response**: Ranks best sellers by total quantity sold, calculating total revenue generated in PKR (excludes cancelled orders).

---

## 6. Security & DBMS Best Practices Implemented

1. **Prepared / Parameterized Queries**: Every SQL query uses `?` placeholders with `pool.execute()` to prevent SQL injection.
2. **ACID Transaction Isolation**: Multi-item orders execute inside a MySQL transaction (`beginTransaction`, `commit`, `rollback`) guaranteeing no orphan order headers or items.
3. **Price Integrity**: Client-side prices are completely disregarded; unit prices are looked up directly from `Menu_Items` at the moment of order placement.
4. **Historical Price Preservation**: `Order_Items.unit_price` preserves the price of a dish at checkout time so future menu price updates do not alter past invoices.
5. **Referential Integrity Defense**: Category and menu item deletions check for active relationships, returning clear error messages instead of causing database crashes.
6. **No Password Exposure**: User passwords and hashes are permanently stripped before responses are sent to the client.
7. **Strict Role Separation**: Public registration can never grant admin access (`role = 'customer'` is hardcoded during registration). Admin routes are guarded by `adminOnly` middleware.
