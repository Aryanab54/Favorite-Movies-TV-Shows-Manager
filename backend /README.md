# Movies & TV Shows Backend

A RESTful API backend for managing favorite movies and TV shows built with Node.js, Express, Prisma, and MySQL.

## Features

- ✅ CRUD operations for movies and TV shows
- ✅ Pagination support for infinite scrolling
- ✅ Input validation with Zod
- ✅ MySQL database with Prisma ORM
- ✅ Error handling middleware
- ✅ Seed data for testing

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Prisma
- **Validation**: Zod
- **CORS**: Enabled for frontend integration

## Prerequisites

- Node.js (v18 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

Make sure MySQL is running on your system. Create a database:

```sql
CREATE DATABASE movies_tv_db;
```

### 3. Environment Configuration

Update the `.env` file with your MySQL credentials:

```env
DATABASE_URL="mysql://username:password@localhost:3306/movies_tv_db"
PORT=5000
NODE_ENV=development
```

### 4. Database Migration

Generate Prisma client and push schema to database:

```bash
npm run db:generate
npm run db:push
```

### 5. Seed Database (Optional)

Add sample data:

```bash
npm run db:seed
```

### 6. Start the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Base URL: `http://localhost:5000/api`

### Health Check
- `GET /health` - Server health status

### Entries
- `GET /entries` - Get all entries with pagination
  - Query params: `page` (default: 1), `limit` (default: 10)
- `GET /entries/:id` - Get entry by ID
- `POST /entries` - Create new entry
- `PUT /entries/:id` - Update entry
- `DELETE /entries/:id` - Delete entry

## Request/Response Examples

### Create Entry
```bash
POST /api/entries
Content-Type: application/json

{
  "title": "Inception",
  "type": "MOVIE",
  "director": "Christopher Nolan",
  "budget": "$160M",
  "location": "LA, Paris, Tokyo",
  "duration": "148 min",
  "year": "2010"
}
```

### Get Entries with Pagination
```bash
GET /api/entries?page=1&limit=10
```

Response:
```json
{
  "entries": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasNext": true
  }
}
```

## Database Schema

### Entry Model
- `id` - Auto-increment primary key
- `title` - String (required, max 255 chars)
- `type` - Enum: MOVIE | TV_SHOW
- `director` - String (required, max 255 chars)
- `budget` - String (required, max 100 chars)
- `location` - String (required, max 255 chars)
- `duration` - String (required, max 100 chars)
- `year` - String (required, max 50 chars)
- `createdAt` - DateTime (auto-generated)
- `updatedAt` - DateTime (auto-updated)

## Validation Rules

All fields are required for creation:
- `title`: 1-255 characters
- `type`: Must be "MOVIE" or "TV_SHOW"
- `director`: 1-255 characters
- `budget`: 1-100 characters
- `location`: 1-255 characters
- `duration`: 1-100 characters
- `year`: 1-50 characters

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `204` - No Content (for delete)
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `500` - Internal Server Error

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-restart
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data

## Project Structure

```
src/
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── routes/         # API routes
├── utils/          # Utilities (Prisma client, validation)
└── server.js       # Main server file
```