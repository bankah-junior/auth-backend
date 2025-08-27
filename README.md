# 🔐 Authentication Backend (Node.js + Express + MongoDB)

This is a secure, production-ready **authentication backend** built with **Node.js, Express, MongoDB, and JWT**.
It provides endpoints for **user registration, login, profile management, and authentication middleware**.

## ✨ Features

* Secure user registration with:

  * `name`
  * `email`
  * `password`
  * `address`
  * `phone number`
* Passwords are **hashed with bcrypt**
* **JWT-based authentication** (access + refresh tokens)
* Input **validation & sanitization** (`express-validator`)
* **Rate limiting** for brute-force protection
* **Helmet** for security headers
* **CORS** properly configured
* **Centralized error handling**
* API documentation with **Swagger**

---

## 📦 Tech Stack

* **Runtime**: [Node.js](https://nodejs.org) (v18+ recommended)
* **Framework**: [Express.js](https://expressjs.com)
* **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com)
* **Auth**: [JWT](https://jwt.io/)
* **Security**: `bcrypt`, `helmet`, `express-rate-limit`, `express-validator`
* **Docs**: Swagger (optional)

---

## ⚙️ Installation

1. **Clone repo**

   ```bash
   git clone https://github.com/bankah-junior/auth-backend
   cd auth-backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set environment variables**
   Create a `.env` file in the root:

   ```ini
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/authdb
   JWT_SECRET=supersecretjwt
   JWT_EXPIRES_IN=1h
   REFRESH_TOKEN_SECRET=supersecretrefresh
   REFRESH_TOKEN_EXPIRES_IN=7d
   ```

4. **Run server**

   ```bash
   npm run dev
   ```

   The server will start on 👉 `http://localhost:5000`

---

## 🔑 API Endpoints

### 1. **Register a user**

`POST /api/auth/register`

**Request body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "address": "123 Main Street",
  "phone": "+233501234567"
}
```

**Response (201):**

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "64f8e2a2c21d3b001c5f4d2e",
    "name": "John Doe",
    "email": "john@example.com",
    "address": "123 Main Street",
    "phone": "+233501234567"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 2. **Login**

`POST /api/auth/login`

**Request body:**

```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR..."
}
```

---

### 3. **Get user profile (Protected)**

`GET /api/users/profile`
Headers:

```
Authorization: Bearer <token>
```

**Response (200):**

```json
{
  "id": "64f8e2a2c21d3b001c5f4d2e",
  "name": "John Doe",
  "email": "john@example.com",
  "address": "123 Main Street",
  "phone": "+233501234567",
  "createdAt": "2025-08-27T09:30:00.000Z"
}
```

---

### 4. **Refresh token**

`POST /api/auth/refresh`

**Request body:**

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR..."
}
```

**Response (200):**

```json
{
  "token": "newAccessToken..."
}
```

---

### 5. **Logout**

`POST /api/auth/logout`
(Invalidate refresh token on server)

---

## 🔐 Security Measures

* **Password hashing**: bcrypt with salt
* **JWT auth**: short-lived access tokens, long-lived refresh tokens
* **Rate limiting**: max requests per IP per minute
* **Input validation / Sanitization**: using `express-validator`
* **Helmet**: secure HTTP headers
* **CORS**: restrict allowed origins
* **Environment variables**: secrets never hardcoded

---

## 🧪 Testing

Run tests with:

```bash
npm test
```

You can also import the Postman collection from `docs/postman_collection.json`.

---

## 📖 API Documentation

* Swagger UI: `http://localhost:5000/docs`

![Swagger Screenshot](Swagger-screenshot.png)

---

## 📂 Project Structure

```
auth-backend/
│── src/
│   │── config/
│   │   └── swagger.js         # Swagger API
│   │── controllers/
│   │   ├── auth.controller.js
│   │   └── user.controller.js
│   │── middleware/
│   │   ├── auth.js            # JWT auth middleware
│   │   ├── errorHandler.js    # Centralized error handling
│   │   ├── rateLimiters.js    # Rate Limiting
│   │   └── validation.js      # Sanitization
│   │── models/
│   │   └── user.js            # User schema
│   │── routes/
│   │   ├── auth.routes.js      # Register/Login
│   │   └── user.routes.js      # Profile
│   │── utils/
│   │   └── tokens.js           # JWT helpers
│   └── app.js
│── .env
│── server.js
│── package.json
└── README.md
```

---

## 📜 License

MIT License © 2025 [Anthony Bekoe Bankah]

