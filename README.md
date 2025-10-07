# 👟 Stylish Sneakers E-Commerce Website

A complete full-stack e-commerce website for selling stylish sneakers with React, Node.js, Express, and MongoDB.

## Features

### Customer Features
- 🏠 Browse sneakers by category
- 🔍 View detailed product information
- 🛒 Add products to cart
- 📦 Checkout and place orders (COD)
- ✅ Order confirmation

### Admin Features
- 🔐 Secure admin login
- 📊 Dashboard with statistics
- ➕ Add, edit, and delete products
- 📋 Manage orders and update status
- 👁️ View detailed order information

## Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Axios
- CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Bcryptjs

## Project Structure

```
sneakers/
├── backend/
│   ├── models/
│   │   ├── Admin.js
│   │   ├── Order.js
│   │   └── Sneaker.js
│   ├── routes/
│   │   ├── admin.js
│   │   ├── orders.js
│   │   └── sneakers.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Admin/
    │   │   │   ├── AdminDashboard.js
    │   │   │   ├── AdminLogin.js
    │   │   │   ├── OrderManagement.js
    │   │   │   └── ProductManagement.js
    │   │   ├── Cart.js
    │   │   ├── Checkout.js
    │   │   ├── Home.js
    │   │   ├── Navbar.js
    │   │   ├── OrderSuccess.js
    │   │   └── ProductDetail.js
    │   ├── styles/
    │   │   └── [All CSS files]
    │   ├── api.js
    │   ├── App.css
    │   ├── App.js
    │   ├── index.css
    │   └── index.js
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. The `.env` file is already configured with your MongoDB URI:
```
MONGODB_URI=mongodb+srv://viyat:200801184@jobportol.d0lj8j0.mongodb.net/sneakers
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
```

4. Start the backend server:
```bash
npm start
```

Or use nodemon for development:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Creating Admin Account

Before you can access the admin panel, you need to create an admin account.

### Method 1: Using API (Postman/Thunder Client)

Send a POST request to `http://localhost:5000/api/admin/register` with:

```json
{
  "username": "admin",
  "password": "admin123",
  "email": "admin@sneakers.com"
}
```

### Method 2: Using Node.js Script

Create a file `backend/createAdmin.js`:

```javascript
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    const admin = new Admin({
      username: 'admin',
      password: 'admin123',
      email: 'admin@sneakers.com'
    });
    await admin.save();
    console.log('Admin created successfully!');
    process.exit();
  })
  .catch(err => console.error(err));
```

Run it:
```bash
node createAdmin.js
```

## Default Admin Credentials

After creating the admin account:
- **Username:** admin
- **Password:** admin123

**⚠️ IMPORTANT:** Change these credentials in production!

## Usage

### Customer Flow
1. Visit `http://localhost:3000`
2. Browse sneakers by category
3. Click on a sneaker to view details
4. Select size and color
5. Add to cart
6. Proceed to checkout
7. Fill in shipping information
8. Place order (COD)
9. Order confirmation

### Admin Flow
1. Click "Admin" in navigation
2. Login with admin credentials
3. View dashboard with statistics
4. Manage products (Add/Edit/Delete)
5. Manage orders (View/Update Status)

## API Endpoints

### Sneakers
- `GET /api/sneakers` - Get all sneakers
- `GET /api/sneakers/featured` - Get featured sneakers
- `GET /api/sneakers/:id` - Get single sneaker
- `POST /api/sneakers` - Create sneaker (Admin)
- `PUT /api/sneakers/:id` - Update sneaker (Admin)
- `DELETE /api/sneakers/:id` - Delete sneaker (Admin)

### Orders
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `DELETE /api/orders/:id` - Delete order (Admin)

### Admin
- `POST /api/admin/login` - Admin login
- `POST /api/admin/register` - Create admin account
- `GET /api/admin/profile` - Get admin profile (Protected)

## Adding Sample Products

You can add products through the admin panel or use the API. Here's a sample product:

```json
{
  "name": "Air Max 270",
  "brand": "Nike",
  "price": 149.99,
  "description": "The Nike Air Max 270 delivers visible cushioning under every step.",
  "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  "sizes": [7, 8, 9, 10, 11, 12],
  "colors": ["Black", "White", "Red", "Blue"],
  "category": "Lifestyle",
  "stock": 50,
  "featured": true
}
```

## Sample Image URLs for Products

Use these free image URLs from Unsplash:
- `https://images.unsplash.com/photo-1542291026-7eec264c27ff` - Nike Air Max
- `https://images.unsplash.com/photo-1549298916-b41d501d3772` - White Sneakers
- `https://images.unsplash.com/photo-1460353581641-37baddab0fa2` - Running Shoes
- `https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa` - Adidas Sneakers
- `https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a` - Basketball Shoes

## Database Schema

### Sneaker Model
- name, brand, price, description, image
- sizes (array), colors (array)
- category, stock, featured

### Order Model
- customerName, email, phone
- address (street, city, state, zipCode, country)
- items (array of products with details)
- totalAmount, status, paymentMethod
- orderDate

### Admin Model
- username, password (hashed), email, role

## Features to Add (Future)

- [ ] User authentication and profiles
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Advanced search and filters
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Order tracking
- [ ] Analytics dashboard

## Troubleshooting

### MongoDB Connection Error
- Check your internet connection
- Verify MongoDB Atlas IP whitelist (add 0.0.0.0/0 for all IPs)
- Ensure credentials are correct in .env file

### Port Already in Use
- Change PORT in backend/.env
- Kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### CORS Errors
- Ensure backend is running before frontend
- Check cors configuration in server.js

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Author

Built with ❤️ for sneaker enthusiasts!

---

**Happy Coding! 🚀**
