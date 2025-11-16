# E-commerce API

This is a simple **E-commerce backend API** built with **Node.js, Express, and Sequelize**.
It provides user authentication, cart management, and order management functionality.

---

## Features

* **User Authentication**

  * Register new users
  * Login existing users
* **Cart Management**

  * Add product to cart
  * View cart
  * Remove product from cart
  * Decrease product quantity
* **Order Management**

  * Checkout cart
  * View user orders
* **Authentication Middleware**

  * Protect cart and order routes for authenticated users

---

## Tech Stack

* Node.js
* Express.js
* Sequelize ORM
* MySQL
* dotenv for environment variables

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/TheMurtaza/ecommerce.git
cd ecommerce
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```env
PORT=3001
DB_HOST=localhost
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
DB_DIALECT=mysql
JWT_SECRET=your_jwt_secret
```

4. Start the server:

```bash
npm run start
```

---

## API Endpoints

### Auth Routes

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login a user        |

### Cart Routes (Protected)

| Method | Endpoint                        | Description                |
| ------ | ------------------------------- | -------------------------- |
| POST   | `/api/cart/add`                 | Add product to cart        |
| GET    | `/api/cart/`                    | View all cart items        |
| DELETE | `/api/cart/remove/:productId`   | Remove a product from cart |
| PUT    | `/api/cart/decrease/:productId` | Decrease quantity by 1     |

### Order Routes (Protected)

| Method | Endpoint               | Description      |
| ------ | ---------------------- | ---------------- |
| POST   | `/api/orders/checkout` | Checkout cart    |
| GET    | `/api/orders/orders`   | View user orders |
