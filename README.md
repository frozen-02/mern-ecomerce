# ShopMERN – Cloud-Based E-Commerce App (MERN Stack)

---

## 📁 Project Structure

```
ecommerce-app/
│
├── server/
│   ├── models/
│   │   ├── Product.js          # Product schema
│   │   └── Cart.js             # Cart schema
│   ├── routes/
│   │   ├── productRoutes.js    # Product API routes
│   │   └── cartRoutes.js       # Cart API routes
│   ├── controllers/
│   │   ├── productController.js
│   │   └── cartController.js
│   └── server.js               # Express entry point
│
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── api.js          # Axios API helpers
│   │   ├── pages/
│   │   │   ├── Home.js         # All products
│   │   │   ├── ProductDetail.js
│   │   │   └── CartPage.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── package.json
├── .env
└── README.md
```

---

## ⚙️ Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Frontend   | React.js + React Router |
| Backend    | Node.js + Express.js    |
| Database   | MongoDB Atlas           |
| ODM        | Mongoose                |
| HTTP Client| Axios                   |

---

## 🔌 REST API Endpoints

| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| GET    | `/api/products`     | Get all products         |
| GET    | `/api/products/:id` | Get single product       |
| POST   | `/api/products`     | Create product (seeding) |
| GET    | `/api/cart`         | Get cart items           |
| POST   | `/api/cart`         | Add item to cart         |
| DELETE | `/api/cart/clear`   | Clear entire cart        |
| DELETE | `/api/cart/:id`     | Remove one cart item     |

---

## 🚀 Setup & Run (Exact Steps)

### Step 1 – Clone
```bash
git clone <your-repo-url>
cd ecommerce-app
```

### Step 2 – Add .env
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/shopmern
PORT=3000
```

### Step 3 – Install backend
```bash
npm install
```

### Step 4 – Install & build frontend
```bash
cd client && npm install
npm run build
cd ..
```

### Step 5 – Start server
```bash
node server/server.js
```

Open: **http://localhost:3000**

---

## ☁️ AWS EC2 Deployment

```bash
# Install Node.js 18 on Ubuntu
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Clone project
git clone <your-repo-url>
cd ecommerce-app

# Setup .env
nano .env   # add MONGO_URI and PORT=3000

# Install and build
npm install
cd client && npm install && npm run build && cd ..

# Run (with PM2 recommended)
sudo npm install -g pm2
pm2 start server/server.js --name shopmern
pm2 save && pm2 startup
```

Open in browser: `http://<EC2-PUBLIC-IP>:3000`
(Make sure port 3000 is open in EC2 Security Group)

---

## 📊 Features

- ✅ View all products with category filter
- ✅ View single product detail
- ✅ Add to cart (with quantity selection)
- ✅ View cart with subtotals
- ✅ Remove item from cart
- ✅ Clear entire cart
- ✅ Simulated checkout (order confirmation)
- ✅ Auto-seed sample products when DB is empty
- ✅ Cart item count shown in navbar
