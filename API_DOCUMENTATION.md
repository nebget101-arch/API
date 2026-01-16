# API Documentation

Base URL: `http://localhost:3000`

## Table of Contents
- [Authentication](#authentication)
- [Users API](#users-api)
- [Products API](#products-api)
- [Posts API](#posts-api)
- [Upload API](#upload-api)

---

## Authentication

### Register New User
**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "johndoe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (409 Conflict):**
```json
{
  "success": false,
  "error": "User with this email already exists"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "secret123"
  }'
```

---

### Login User
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "johndoe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "secret123"
  }'
```

---

### Get Current User Profile
**Endpoint:** `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "johndoe",
    "email": "john@example.com",
    "createdAt": "2026-01-16T10:30:00.000Z"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "error": "Access token required"
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## Users API

### Get All Users
**Endpoint:** `GET /api/users`

**Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "age": 30
    },
    {
      "id": "2",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "age": 25
    }
  ]
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/users
```

---

### Get User by ID
**Endpoint:** `GET /api/users/:id`

**URL Parameters:**
- `id` (required) - User ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "User not found"
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/users/1
```

---

### Create New User
**Endpoint:** `POST /api/users`

**Request Body:**
```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "age": 28
}
```

**Required Fields:**
- `name` (string)
- `email` (string)

**Optional Fields:**
- `age` (number)

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 28
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Name and email are required"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 28
  }'
```

---

### Update User
**Endpoint:** `PUT /api/users/:id`

**URL Parameters:**
- `id` (required) - User ID

**Request Body:**
```json
{
  "name": "Alice Smith",
  "email": "alice.smith@example.com",
  "age": 29
}
```

**All fields are optional. Only provided fields will be updated.**

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Alice Smith",
    "email": "alice.smith@example.com",
    "age": 29
  }
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Smith",
    "age": 29
  }'
```

---

### Delete User
**Endpoint:** `DELETE /api/users/:id`

**URL Parameters:**
- `id` (required) - User ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

---

## Products API

### Get All Products
**Endpoint:** `GET /api/products`

**Query Parameters:**
- `category` (string) - Filter by category (e.g., "Electronics", "Furniture")
- `inStock` (boolean) - Filter by stock status (true/false)
- `minPrice` (number) - Minimum price filter
- `maxPrice` (number) - Maximum price filter
- `sort` (string) - Sort by price ("price_asc" or "price_desc")

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": "1",
      "name": "Laptop",
      "price": 999.99,
      "category": "Electronics",
      "inStock": true
    },
    {
      "id": "2",
      "name": "Phone",
      "price": 699.99,
      "category": "Electronics",
      "inStock": true
    }
  ]
}
```

**cURL Examples:**
```bash
# Get all products
curl http://localhost:3000/api/products

# Filter by category
curl "http://localhost:3000/api/products?category=Electronics"

# Filter by stock and price range
curl "http://localhost:3000/api/products?inStock=true&minPrice=100&maxPrice=500"

# Sort by price ascending
curl "http://localhost:3000/api/products?sort=price_asc"

# Combine filters
curl "http://localhost:3000/api/products?category=Electronics&inStock=true&sort=price_desc"
```

---

### Get Product by ID
**Endpoint:** `GET /api/products/:id`

**URL Parameters:**
- `id` (required) - Product ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics",
    "inStock": true
  }
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/products/1
```

---

### Create New Product
**Endpoint:** `POST /api/products`

**Request Body:**
```json
{
  "name": "Wireless Mouse",
  "price": 29.99,
  "category": "Electronics",
  "inStock": true
}
```

**Required Fields:**
- `name` (string)
- `price` (number)
- `category` (string)

**Optional Fields:**
- `inStock` (boolean) - Default: true

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Wireless Mouse",
    "price": 29.99,
    "category": "Electronics",
    "inStock": true
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Mouse",
    "price": 29.99,
    "category": "Electronics",
    "inStock": true
  }'
```

---

### Update Product
**Endpoint:** `PUT /api/products/:id`

**URL Parameters:**
- `id` (required) - Product ID

**Request Body:**
```json
{
  "name": "Gaming Mouse",
  "price": 49.99,
  "inStock": false
}
```

**All fields are optional.**

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Gaming Mouse",
    "price": 49.99,
    "category": "Electronics",
    "inStock": false
  }
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 49.99,
    "inStock": false
  }'
```

---

### Delete Product
**Endpoint:** `DELETE /api/products/:id`

**URL Parameters:**
- `id` (required) - Product ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": {
    "id": "1",
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics",
    "inStock": true
  }
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

---

## Posts API

### Get All Posts
**Endpoint:** `GET /api/posts`

**Query Parameters:**
- `page` (number) - Page number (default: 1)
- `limit` (number) - Items per page (default: 10)
- `author` (string) - Filter by author name
- `search` (string) - Search in title and content

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "First Post",
      "content": "This is the first post",
      "author": "John",
      "createdAt": "2026-01-01"
    },
    {
      "id": "2",
      "title": "Second Post",
      "content": "This is the second post",
      "author": "Jane",
      "createdAt": "2026-01-02"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 1,
    "totalItems": 5,
    "itemsPerPage": 10
  }
}
```

**cURL Examples:**
```bash
# Get first page with default limit
curl http://localhost:3000/api/posts

# Get second page with 5 items per page
curl "http://localhost:3000/api/posts?page=2&limit=5"

# Filter by author
curl "http://localhost:3000/api/posts?author=John"

# Search posts
curl "http://localhost:3000/api/posts?search=first"

# Combine pagination and filters
curl "http://localhost:3000/api/posts?page=1&limit=5&author=John&search=post"
```

---

### Get Post by ID
**Endpoint:** `GET /api/posts/:id`

**URL Parameters:**
- `id` (required) - Post ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "First Post",
    "content": "This is the first post",
    "author": "John",
    "createdAt": "2026-01-01"
  }
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/posts/1
```

---

### Create New Post
**Endpoint:** `POST /api/posts`

**Request Body:**
```json
{
  "title": "My New Post",
  "content": "This is the content of my new post",
  "author": "Alice"
}
```

**Required Fields:**
- `title` (string)
- `content` (string)

**Optional Fields:**
- `author` (string) - Default: "Anonymous"

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "My New Post",
    "content": "This is the content of my new post",
    "author": "Alice",
    "createdAt": "2026-01-16"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Post",
    "content": "This is the content of my new post",
    "author": "Alice"
  }'
```

---

### Update Post
**Endpoint:** `PUT /api/posts/:id`

**URL Parameters:**
- `id` (required) - Post ID

**Request Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content"
}
```

**All fields are optional.**

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Updated Title",
    "content": "Updated content",
    "author": "John",
    "createdAt": "2026-01-01"
  }
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:3000/api/posts/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "content": "Updated content"
  }'
```

---

### Delete Post
**Endpoint:** `DELETE /api/posts/:id`

**URL Parameters:**
- `id` (required) - Post ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Post deleted successfully",
  "data": {
    "id": "1",
    "title": "First Post",
    "content": "This is the first post",
    "author": "John",
    "createdAt": "2026-01-01"
  }
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:3000/api/posts/1
```

---

## Upload API

### Upload File (Simulation)
**Endpoint:** `POST /api/upload`

**Request Body:**
```json
{
  "filename": "document.pdf",
  "filesize": 1024000,
  "filetype": "application/pdf"
}
```

**Required Fields:**
- `filename` (string)

**Optional Fields:**
- `filesize` (number) - File size in bytes
- `filetype` (string) - MIME type

**Response (201 Created):**
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "filename": "document.pdf",
    "filesize": 1024000,
    "filetype": "application/pdf",
    "uploadedAt": "2026-01-16T10:30:00.000Z"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/upload \
  -H "Content-Type: application/json" \
  -d '{
    "filename": "document.pdf",
    "filesize": 1024000,
    "filetype": "application/pdf"
  }'
```

---

### Get All Uploaded Files
**Endpoint:** `GET /api/upload`

**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "1",
      "filename": "document.pdf",
      "filesize": 1024000,
      "filetype": "application/pdf",
      "uploadedAt": "2026-01-16T10:30:00.000Z"
    }
  ]
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/upload
```

---

### Get File by ID
**Endpoint:** `GET /api/upload/:id`

**URL Parameters:**
- `id` (required) - File ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "filename": "document.pdf",
    "filesize": 1024000,
    "filetype": "application/pdf",
    "uploadedAt": "2026-01-16T10:30:00.000Z"
  }
}
```

**cURL Example:**
```bash
curl http://localhost:3000/api/upload/1
```

---

### Delete File
**Endpoint:** `DELETE /api/upload/:id`

**URL Parameters:**
- `id` (required) - File ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "File deleted successfully",
  "data": {
    "id": "1",
    "filename": "document.pdf",
    "filesize": 1024000,
    "filetype": "application/pdf",
    "uploadedAt": "2026-01-16T10:30:00.000Z"
  }
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:3000/api/upload/1
```

---

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message description"
}
```

### Pagination Response
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 10
  }
}
```

---

## HTTP Status Codes

- `200 OK` - Request succeeded
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request parameters
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Invalid or expired token
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource already exists
- `500 Internal Server Error` - Server error

---

## Testing the API

### Using cURL
All examples in this documentation use cURL. Copy and paste them into your terminal.

### Using Postman
1. Import the endpoints into Postman
2. Set the base URL to `http://localhost:3000`
3. For protected routes, add Authorization header: `Bearer YOUR_TOKEN`

### Using JavaScript Fetch
```javascript
// Example: Get all users
fetch('http://localhost:3000/api/users')
  .then(response => response.json())
  .then(data => console.log(data));

// Example: Create a user
fetch('http://localhost:3000/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
  })
})
  .then(response => response.json())
  .then(data => console.log(data));

// Example: Login with authentication
fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'secret123'
  })
})
  .then(response => response.json())
  .then(data => {
    const token = data.data.token;
    // Use token for protected routes
  });
```

---

## Notes

- All timestamps are in ISO 8601 format
- This API uses in-memory storage (data resets on server restart)
- For production, implement proper database storage
- Update JWT_SECRET in .env for production use
- Add rate limiting and input validation for production
