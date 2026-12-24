# Desi Zaika Restaurant — Frontend Application

Modern React frontend for the **Desi Zaika Restaurant Management System**, connected to the Node.js/Express backend and MySQL database.

---

## 🛠️ Technology Stack

- **React 18** + **Vite**
- **React Router DOM v7** (Nested layouts, protected routes, admin guards)
- **Tailwind CSS** (Custom emerald and amber Pakistani royal theme)
- **Axios** (Centralized HTTP client with automatic JWT token attachment)
- **React Context API**:
  - `AuthContext`: Login, registration, token persistence, and role helpers
  - `CartContext`: Cart state, Pakistani Rupees calculations, delivery fee, drawer control
- **Currency**: Pakistani Rupees (`Rs.` / `PKR`) formatted via `formatPKR()`

---

## 📁 Architecture & Folder Structure

```
Frontend/src/
├── api/                  # Axios services integrated with backend endpoints
│   ├── axios.js          # Base axios instance + JWT authorization interceptor
│   ├── authApi.js        # /api/auth (login, register, getMe)
│   ├── categoryApi.js    # /api/categories (CRUD)
│   ├── menuApi.js        # /api/menu (CRUD + availability toggle)
│   ├── orderApi.js       # /api/orders (checkout, history, admin queue, status update)
│   └── dashboardApi.js   # /api/dashboard (stats, recent orders, best-selling dishes)
├── components/
│   ├── admin/            # AdminSidebar, AdminHeader
│   ├── common/           # Navbar, Footer, StatusBadge, LoadingSpinner
│   └── customer/         # DishCard, CartDrawer
├── context/
│   ├── AuthContext.jsx   # Global user state & JWT authentication
│   └── CartContext.jsx   # Global cart management & PKR pricing
├── layouts/
│   ├── CustomerLayout.jsx# Customer navbar, body, cart drawer, and footer
│   └── AdminLayout.jsx   # Admin sidebar, header, and management views
├── pages/
│   ├── auth/             # LoginPage, RegisterPage
│   ├── customer/         # HomePage, MenuPage, CartPage, CheckoutPage, MyOrdersPage, OrderDetailsPage
│   ├── admin/            # AdminDashboardPage, AdminOrdersPage, AdminMenuPage, AdminCategoriesPage
│   └── NotFoundPage.jsx  # 404 handler
├── routes/
│   ├── ProtectedRoute.jsx# Auth route guard (redirects unauthenticated to /login)
│   └── AdminRoute.jsx    # Admin route guard (role === 'admin')
├── utils/
│   ├── currency.js       # PKR currency formatting helper
│   ├── formatCurrency.js # formatPKR helper
│   └── foodImages.js     # Unsplash imagery mapping for Pakistani dishes
├── App.jsx               # Central React Router Dom configuration
└── main.jsx              # App entry point with Context Providers
```

---

## 🚀 Getting Started

### 1. Environment Configuration

Verify `Frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`.

### 4. Build for Production

```bash
npm run build
```

---

## 🔐 Demo Credentials

Quick autofill buttons are available on the `/login` screen:

| Role | Name | Email | Password |
|---|---|---|---|
| **Admin** | Tariq Mehmood | `admin@desizaika.pk` | `admin123` |
| **Customer** | Ahmed Khan | `ahmed.khan@example.com` | `password123` |
| **Customer** | Fatima Ali | `fatima.ali@example.com` | `password123` |

---

## 🍽️ Key Features

- **Food Menu & Real-time Search**: Filter by category (BBQ, Biryani & Rice, Karahi & Handi, Fast Food, Desserts, Drinks) and search dishes live.
- **Cart & Slide-over Drawer**: Real-time quantity adjustments, PKR totals, and flat standard delivery charge.
- **Transactional Checkout**: Enter Pakistani delivery address, city, phone number, and special instructions. Submits directly to the backend MySQL transaction (`START TRANSACTION`, `COMMIT`, `ROLLBACK`).
- **Customer Order Tracking**: Real-time order progress tracker (`Pending` → `Preparing` → `Ready` → `Delivered`), itemized receipt breakdowns, and invoice printing.
- **Executive Admin Dashboard**: Real-time metric cards (Delivered Revenue in PKR, Total Orders, Kitchen Pending, Average Order Value), recent orders queue, and top 5 best-selling dishes.
- **Live Kitchen Queue**: Filter orders by status, change status via dropdown, and inspect detailed line items.
- **Menu & Stock Management**: Add/edit Pakistani dishes, set prices in PKR, toggle instant online availability (`In Stock` / `Out of Stock`), and delete unreferenced dishes.
- **Category Control**: Create, rename, and delete categories with referential integrity protection.
