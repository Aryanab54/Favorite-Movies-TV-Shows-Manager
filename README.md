# Favorite Movies & TV Shows Manager

A full-stack web application for managing your favorite movies and TV shows with infinite scrolling, authentication, and CRUD operations.

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- TailwindCSS for styling
- React Hook Form with Zod validation
- Axios for API calls
- React Hot Toast for notifications

### Backend
- Node.js with Express
- MySQL database
- Prisma ORM
- JWT authentication
- Zod for schema validation
- Bcrypt for password hashing

## Features

- ✅ User authentication (login/register)
- ✅ Add new movies/TV shows
- ✅ View all entries in a table with infinite scroll
- ✅ Edit existing entries
- ✅ Delete entries with confirmation
- ✅ Responsive design
- ✅ Form validation
- ✅ Error handling

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MySQL database
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd "backend "
```

2. Install dependencies:
```bash
npm install
```

3. Set up your MySQL database and update the `.env` file with your database credentials:
```env
DATABASE_URL="mysql://username:password@localhost:3306/database_name"
PORT=3001
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
```

4. Generate Prisma client and push schema to database:
```bash
npm run db:generate
npm run db:push
```

5. Seed the database with demo data:
```bash
npm run db:seed
```

6. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Demo Credentials

Use these credentials to test the application:
- **Email:** demo@example.com
- **Password:** demo123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Entries
- `GET /api/entries` - Get all entries (with pagination)
- `POST /api/entries` - Create new entry
- `PUT /api/entries/:id` - Update entry
- `DELETE /api/entries/:id` - Delete entry

## Database Schema

### Users Table
- id (Primary Key)
- email (Unique)
- password (Hashed)
- name
- createdAt
- updatedAt

### Entries Table
- id (Primary Key)
- title
- type (MOVIE | TV_SHOW)
- director
- budget
- location
- duration
- year
- poster (optional)
- userId (Foreign Key)
- createdAt
- updatedAt

## Development

### Running Both Servers
You can run both frontend and backend simultaneously by opening two terminal windows:

Terminal 1 (Backend):
```bash
cd "backend "
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

Backend is ready for production deployment as-is.

## Deployment

### Frontend
Can be deployed to Vercel, Netlify, or any static hosting service.

### Backend
Can be deployed to Railway, Render, Heroku, or any Node.js hosting service.

Make sure to:
1. Set up a production MySQL database
2. Update environment variables
3. Run database migrations on production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License