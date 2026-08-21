# Multi-Role MERN E-Commerce Website

A full-stack e-commerce platform built with the MERN stack (MongoDB, Express, React, Node.js) supporting three user roles — **Admin**, **Vendor**, and **Customer** — with product management, shopping cart, order processing, reviews, and email notifications.

## Project Objective

This application allows customers to browse products, manage their shopping cart, place orders, and review products. It provides separate dashboards for Admins and Vendors to manage the platform.

Core features include:
- User authentication
- Role-based authorization
- Brand management
- Category management
- Product management
- Image uploading
- Product search and filtering
- Shopping cart
- Order management
- Product reviews
- Email notifications
- Admin dashboard
- Vendor dashboard

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- React Bootstrap
- React Icons
- React Toastify
- Redux Toolkit
- FormData for image uploading

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Additional Packages
- bcryptjs
- jsonwebtoken
- multer
- nodemailer
- cors
- dotenv
- express-validator
- nodemon (dev dependency)

## User Roles

The application supports three roles:

### Admin
- View all registered users and vendors
- Update user roles, activate/deactivate users
- Manage brands and categories
- Manage all products
- View and update order status
- Delete inappropriate reviews
- View sales reports and dashboard statistics

### Vendor
- Create, view, update, and delete their own products
- Manage product quantity
- View orders containing their products
- View product reviews and basic sales statistics

### Customer
- Register, log in, and manage their profile
- Browse, search, filter, and sort products
- View product details
- Add products to cart and manage quantities
- Place orders and view order history
- Cancel eligible orders
- Add, update, and delete their own product reviews

## Project Structure

### Backend (`/server`)
```
server/
├── config/            # Database connection
├── controllers/        # Route handlers
├── models/             # Mongoose schemas
├── routes/              # Express routers
├── middleware/         # Auth, role, upload, validation, error handling
├── validators/           # express-validator schemas
├── services/            # Email, order, and cart business logic
├── utils/               # Token generation, email sending, price calculations
├── uploads/             # Uploaded images (profiles, brands, categories, products)
├── .env
├── app.js
├── server.js
└── package.json
```

### Frontend (`/client`)
```
client/
├── src/
│   ├── api/              # Axios API modules
│   ├── components/       # Reusable UI components
│   ├── layouts/          # Main, Admin, and Vendor layouts
│   ├── pages/             # Common, admin, and vendor pages
│   ├── redux/             # Store and slices (auth, product, cart, order)
│   ├── routes/            # Protected and role-based route guards
│   ├── utils/              # Price and date formatting helpers
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Database Models

- **User** — name, email, password, contactNumber, role (admin/vendor/customer), address, profileImage, isActive, emailVerified
- **Brand** — brandName, brandImage, isActive, createdBy, updatedBy
- **Category** — categoryName, categoryImage, isActive, createdBy, updatedBy
- **Product** — name, description, category_id, brand_id, price, discount, quantity, mainImage, productImages, isAvailable, isFeatured, reviews, createdBy, updatedBy
- **Cart** — user_id (unique, one active cart per customer), products (product_id, quantity)
- **Order** — user_id, products (with vendor_id, price/discount snapshots), shippingAddress, subtotal, discountAmount, deliveryCharge, totalAmount, paymentMethod, paymentStatus, orderStatus, timestamps

## API Overview

### Auth — `/api/auth`
| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/register` | Register a new customer |
| POST | `/login` | Log in and receive a JWT |
| GET | `/getUserInfo` | Get logged-in user info |
| PUT | `/changePassword` | Change password |
| POST | `/forgotPassword` | Request a password reset |
| POST | `/resetPassword` | Reset password with token |

### Users — `/api/users` *(Admin only unless noted)*
`getAllUsers`, `getUserById/:USER_ID`, `updateProfile` *(any user)*, `uploadProfileImage`, `updateRole/:USER_ID`, `updateStatus/:USER_ID`, `deleteUser/:USER_ID`

### Brands — `/api/brands`
`createBrand`, `getAllBrands`, `getActiveBrands`, `getBrandById/:BRAND_ID`, `updateBrand/:BRAND_ID`, `deleteBrand/:BRAND_ID`, `updateBrandStatus/:BRAND_ID` *(mutations are Admin only)*

### Categories — `/api/categories`
`createCategory`, `getAllCategories`, `getActiveCategories`, `getCategoryById/:CATEGORY_ID`, `updateCategory/:CATEGORY_ID`, `deleteCategory/:CATEGORY_ID`, `updateCategoryStatus/:CATEGORY_ID` *(mutations are Admin only)*

### Products — `/api/products`
`createProduct` *(Admin/Vendor)*, `getAllProducts`, `getProductById/:PRODUCT_ID`, `updateProduct/:PRODUCT_ID` *(Admin or owning Vendor)*, `deleteProduct/:PRODUCT_ID`, `getProductsByCategory/:CATEGORY_ID`, `getProductsByBrand/:BRAND_ID`, `getProductsByVendor/:VENDOR_ID`, `getMyProducts` *(Vendor)*, `getFeaturedProducts`, `getLatestProducts`, `getTopRatedProducts`, `search?query=`, `filter?category=&brand=&minPrice=&maxPrice=&rating=`, `sort?sortBy=&order=`, pagination via `?page=&limit=`

### Reviews — `/api/reviews`
`addReview/:PRODUCT_ID`, `getReviews/:PRODUCT_ID`, `updateReview/:PRODUCT_ID/:REVIEW_ID`, `deleteReview/:PRODUCT_ID/:REVIEW_ID`

### Cart — `/api/cart` *(logged-in customers only)*
`addToCart`, `getCart`, `increaseQuantity/:PRODUCT_ID`, `decreaseQuantity/:PRODUCT_ID`, `updateQuantity/:PRODUCT_ID`, `removeProduct/:PRODUCT_ID`, `clearCart`

### Orders — `/api/orders`
`placeOrder`, `getMyOrders`, `getOrderById/:ORDER_ID`, `cancelOrder/:ORDER_ID`, `getAllOrders` *(Admin)*, `updateOrderStatus/:ORDER_ID` *(Admin)*, `getVendorOrders` *(Vendor)*

## Key Business Rules

- One customer has only one active cart; cart quantity can't exceed available stock.
- Duplicate products aren't added twice to a cart — quantity is increased instead.
- All cart and order totals are calculated on the backend, never trusted from the client.
- Product stock decreases after a successful order, and product availability turns `false` when stock hits zero.
- The cart is cleared after an order is placed.
- Customers can only cancel eligible (non-delivered) orders.
- Vendors can only modify their own products and view orders containing their own products.
- Only Admins can manage brands, categories, and view all orders.
- Inactive users cannot log in.

## Getting Started

### Prerequisites
- Node.js and npm
- MongoDB (local or Atlas)

### Backend Setup
```bash
cd Backend
npm install
# create a .env file with MONGO_URI, JWT_SECRET, and email/service credentials
npm run dev
```

### Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```

### Environment Variables (`server/.env`)
```
PORT=5004
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_HOST=...
EMAIL_USER=...
EMAIL_PASS=...
```
> Do not commit your actual `.env` file to GitHub.

## Bonus Features (Optional)

Wishlist, coupon codes, online payments (Razorpay/Stripe), OTP verification, product comparison, recently viewed products, delivery partner role, PDF invoices, sales charts, dark mode, and more.

## License

This project was built as part of a MERN stack development assignment.
