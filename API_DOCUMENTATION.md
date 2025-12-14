# Sweet Shop Management System - API Documentation

## Overview
This document describes all available REST API endpoints for the Sweet Shop Management System. All endpoints return JSON responses.

## Base URL
\`\`\`
http://localhost:3000/api
\`\`\`

## Authentication
The API uses JWT tokens stored in HTTP-only cookies. Protected endpoints require authentication.

---

## Authentication Endpoints

### Register User
**POST** `/api/auth/register`

Creates a new customer account.

**Request Body:**
\`\`\`json
{
  "username": "string (required)",
  "email": "string (required)",
  "password": "string (required, min 6 characters)"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "message": "User registered successfully",
  "user": {
    "id": "string",
    "username": "string",
    "email": "string",
    "role": "customer"
  }
}
\`\`\`

**Errors:**
- 400: Missing fields or invalid password length
- 409: User already exists or username taken

---

### Login
**POST** `/api/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
\`\`\`json
{
  "email": "string (required)",
  "password": "string (required)"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "message": "Login successful",
  "user": {
    "id": "string",
    "username": "string",
    "email": "string",
    "role": "customer | admin"
  }
}
\`\`\`

**Errors:**
- 400: Missing email or password
- 401: Invalid credentials

**Default Admin Credentials:**
- Email: `admin@sweetshop.com`
- Password: `admin123`

---

### Logout
**POST** `/api/auth/logout`

Clear authentication token.

**Response (200):**
\`\`\`json
{
  "message": "Logged out successfully"
}
\`\`\`

---

### Get Current User
**GET** `/api/auth/me`

Get currently authenticated user information.

**Response (200):**
\`\`\`json
{
  "user": {
    "id": "string",
    "username": "string",
    "email": "string",
    "role": "customer | admin"
  }
}
\`\`\`

**Errors:**
- 401: Not authenticated

---

## Sweets Endpoints

### Get All Sweets
**GET** `/api/sweets`

Retrieve all sweets in the inventory. Public endpoint.

**Response (200):**
\`\`\`json
{
  "sweets": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "price": "number",
      "stock": "number",
      "category": "string",
      "imageUrl": "string",
      "createdAt": "Date",
      "updatedAt": "Date"
    }
  ]
}
\`\`\`

---

### Get Sweet by ID
**GET** `/api/sweets/:id`

Retrieve a specific sweet by ID.

**Response (200):**
\`\`\`json
{
  "sweet": {
    "id": "string",
    "name": "string",
    "description": "string",
    "price": "number",
    "stock": "number",
    "category": "string",
    "imageUrl": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
\`\`\`

**Errors:**
- 404: Sweet not found

---

### Create Sweet
**POST** `/api/sweets`

Create a new sweet. **Admin only**.

**Request Body:**
\`\`\`json
{
  "name": "string (required)",
  "description": "string (required)",
  "price": "number (required, >= 0)",
  "stock": "number (required, >= 0)",
  "category": "string (required)",
  "imageUrl": "string (optional)"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "sweet": {
    "id": "string",
    "name": "string",
    "description": "string",
    "price": "number",
    "stock": "number",
    "category": "string",
    "imageUrl": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
\`\`\`

**Errors:**
- 400: Missing required fields or invalid values
- 401: Not authenticated
- 403: Admin access required

---

### Update Sweet
**PUT** `/api/sweets/:id`

Update an existing sweet. **Admin only**.

**Request Body:**
\`\`\`json
{
  "name": "string (optional)",
  "description": "string (optional)",
  "price": "number (optional)",
  "stock": "number (optional)",
  "category": "string (optional)",
  "imageUrl": "string (optional)"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "sweet": {
    "id": "string",
    "name": "string",
    "description": "string",
    "price": "number",
    "stock": "number",
    "category": "string",
    "imageUrl": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
\`\`\`

**Errors:**
- 401: Not authenticated
- 403: Admin access required
- 404: Sweet not found

---

### Delete Sweet
**DELETE** `/api/sweets/:id`

Delete a sweet. **Admin only**.

**Response (200):**
\`\`\`json
{
  "message": "Sweet deleted successfully"
}
\`\`\`

**Errors:**
- 401: Not authenticated
- 403: Admin access required
- 404: Sweet not found

---

### Restock Sweet
**POST** `/api/sweets/:id/restock`

Add stock to an existing sweet. **Admin only**.

**Request Body:**
\`\`\`json
{
  "quantity": "number (required, > 0)"
}
\`\`\`

**Response (200):**
\`\`\`json
{
  "sweet": {
    "id": "string",
    "name": "string",
    "description": "string",
    "price": "number",
    "stock": "number (updated)",
    "category": "string",
    "imageUrl": "string",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
\`\`\`

**Errors:**
- 400: Invalid quantity
- 401: Not authenticated
- 403: Admin access required
- 404: Sweet not found

---

## Purchase Endpoints

### Get Purchase History
**GET** `/api/purchases`

Get all purchases for the authenticated user. **Requires authentication**.

**Response (200):**
\`\`\`json
{
  "purchases": [
    {
      "id": "string",
      "userId": "string",
      "sweetId": "string",
      "quantity": "number",
      "totalPrice": "number",
      "createdAt": "Date",
      "sweet": {
        "id": "string",
        "name": "string",
        "description": "string",
        "price": "number",
        "stock": "number",
        "category": "string",
        "imageUrl": "string"
      }
    }
  ]
}
\`\`\`

**Errors:**
- 401: Not authenticated

---

### Create Purchase
**POST** `/api/purchases`

Purchase sweets. **Requires authentication**.

**Request Body:**
\`\`\`json
{
  "sweetId": "string (required)",
  "quantity": "number (required, > 0)"
}
\`\`\`

**Response (201):**
\`\`\`json
{
  "purchase": {
    "id": "string",
    "userId": "string",
    "sweetId": "string",
    "quantity": "number",
    "totalPrice": "number",
    "createdAt": "Date"
  }
}
\`\`\`

**Errors:**
- 400: Invalid purchase data or insufficient stock
- 401: Not authenticated
- 404: Sweet not found

**Note:** This endpoint automatically updates the sweet's stock by subtracting the purchased quantity.

---

## Error Responses

All error responses follow this format:

\`\`\`json
{
  "error": "Error message description"
}
\`\`\`

Common HTTP status codes:
- **400**: Bad Request - Invalid input data
- **401**: Unauthorized - Authentication required
- **403**: Forbidden - Insufficient permissions
- **404**: Not Found - Resource doesn't exist
- **409**: Conflict - Resource already exists
- **500**: Internal Server Error - Server-side error

---

## Data Models

### User
\`\`\`typescript
{
  id: string
  username: string
  email: string
  password: string // hashed
  role: "customer" | "admin"
  createdAt: Date
}
\`\`\`

### Sweet
\`\`\`typescript
{
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
  imageUrl?: string
  createdAt: Date
  updatedAt: Date
}
\`\`\`

### Purchase
\`\`\`typescript
{
  id: string
  userId: string
  sweetId: string
  quantity: number
  totalPrice: number
  createdAt: Date
}
\`\`\`

---

## Testing the API

You can test the API using tools like:
- **cURL**
- **Postman**
- **Thunder Client** (VS Code extension)
- **fetch** in browser console

### Example cURL Commands

**Register:**
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
\`\`\`

**Login:**
\`\`\`bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@sweetshop.com","password":"admin123"}' \
  -c cookies.txt
\`\`\`

**Get Sweets:**
\`\`\`bash
curl http://localhost:3000/api/sweets
\`\`\`

**Create Purchase (with auth):**
\`\`\`bash
curl -X POST http://localhost:3000/api/purchases \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"sweetId":"sweet-id-here","quantity":2}'
\`\`\`

---

## Security Notes

1. **JWT Tokens**: Stored in HTTP-only cookies to prevent XSS attacks
2. **Password Hashing**: Uses bcrypt with 10 salt rounds
3. **Role-Based Access**: Admin endpoints check user role before allowing access
4. **Input Validation**: All endpoints validate input data
5. **Error Handling**: Errors don't expose sensitive system information

---

## Development Notes

- The current implementation uses **in-memory storage** for development
- Data resets when the server restarts
- For production, replace with a persistent database (PostgreSQL, MongoDB, etc.)
- Environment variable `JWT_SECRET` should be set securely in production
- Default admin account should be changed in production
