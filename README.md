# Node.js REST API with Multiple Scenarios

A comprehensive REST API built with Node.js and Express demonstrating various common API scenarios.

## Features

- ✅ **User Management** - Full CRUD operations
- ✅ **Product Catalog** - Filtering, sorting, and search
- ✅ **Authentication** - JWT-based register/login
- ✅ **Blog Posts** - Pagination and search
- ✅ **File Upload** - Simulated file handling

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Root
- `GET /` - API information and available endpoints

### Users (`/api/users`)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "age": 30}'
```

### Products (`/api/products`)
- `GET /api/products` - Get all products (supports filtering & sorting)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

**Query Parameters:**
- `category` - Filter by category
- `inStock` - Filter by stock status (true/false)
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `sort` - Sort by price (price_asc, price_desc)

**Example Request:**
```bash
curl "http://localhost:3000/api/products?category=Electronics&inStock=true&sort=price_asc"
```

### Authentication (`/api/auth`)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

**Example Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "johndoe", "email": "john@example.com", "password": "secret123"}'
```

**Example Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "secret123"}'
```

**Protected Route:**
```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Posts (`/api/posts`)
- `GET /api/posts` - Get all posts (with pagination)
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `author` - Filter by author
- `search` - Search in title and content

**Example Request:**
```bash
curl "http://localhost:3000/api/posts?page=1&limit=5&author=John"
```

### Upload (`/api/upload`)
- `POST /api/upload` - Upload file (simulation)
- `GET /api/upload` - Get all uploaded files
- `GET /api/upload/:id` - Get file by ID
- `DELETE /api/upload/:id` - Delete file

**Example Upload:**
```bash
curl -X POST http://localhost:3000/api/upload \
  -H "Content-Type: application/json" \
  -d '{"filename": "document.pdf", "filesize": 1024, "filetype": "application/pdf"}'
```

## Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Response Format

All API responses follow this format:

**Success:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "error": "Error message"
}
```

## Technologies Used

- **Express.js** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **UUID** - Unique ID generation
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Notes

- This API uses in-memory storage. Data will be lost on server restart.
- For production, replace in-memory storage with a real database (MongoDB, PostgreSQL, etc.)
- Update the JWT_SECRET in production
- Add proper validation and error handling for production use

## License

MIT
