# Internship_week_9-_task

# 📘 Blog Backend REST API

A secure and modular Blog Backend REST API built using Node.js and Express.js.  
This project implements authentication using JWT, password hashing with bcrypt, and complete CRUD operations for blog posts.

---

## 🚀 Features

- User Registration
- User Login (JWT Authentication)
- Password Hashing using bcrypt
- Protected Routes using Middleware
- Create, Read, Update, Delete (CRUD) Blog Posts
- Structured JSON Responses
- Modular Project Architecture
- Environment Variable Configuration

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- CORS
- (Optional) MongoDB / In-memory Storage

---

## 📁 Project Structure

```

blog-api/
│
├── controllers/
│   ├── authController.js
│   └── postController.js
│
├── routes/
│   ├── authRoutes.js
│   └── postRoutes.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/ (if database used)
│   └── User.js
│
├── config/
│   └── db.js
│
├── server.js
├── package.json
└── .env

```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```

git clone <your-repository-url>
cd blog-api

```

### 2️⃣ Install Dependencies

```

npm install

```

### 3️⃣ Create `.env` File

```

PORT=5000
JWT_SECRET=your_secret_key_here

```

### 4️⃣ Start Server

```

npm start

```

Server will run at:

```

[http://localhost:5000](http://localhost:5000)

```

---

## 🔐 Authentication Flow

1. Register a new user.
2. Login with email & password.
3. Receive JWT token.
4. Use token in Authorization header:

```

Authorization: Bearer <your_token>

```

5. Access protected routes.

---

## 📌 API Endpoints

### 🔹 Authentication

| Method | Endpoint | Description |
|--------|----------|------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and get JWT token |

---

### 🔹 Blog Posts (Protected Routes)

| Method | Endpoint | Description |
|--------|----------|------------|
| GET | /api/posts | Get all posts |
| POST | /api/posts | Create new post |
| PUT | /api/posts/:id | Update a post |
| DELETE | /api/posts/:id | Delete a post |

---

## 🧪 Testing

You can test the API using:

- Postman
- Thunder Client (VS Code)
- cURL

Make sure to:
- Login first
- Copy the token
- Add it to Authorization → Bearer Token

---

## 🛡️ Security Implementation

- Password hashing with bcrypt
- JWT-based stateless authentication
- Protected routes using middleware
- Environment variable management using dotenv

---

## 📈 Future Enhancements

- Database integration (MongoDB)
- Pagination & filtering
- Role-based access control
- Swagger API documentation
- Rate limiting
- Refresh tokens


```

