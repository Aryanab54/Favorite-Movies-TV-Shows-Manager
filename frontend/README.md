# Favorite Movies & TV Shows Manager - Frontend

A modern React application built with Vite, TypeScript, and TailwindCSS for managing your favorite movies and TV shows.

## Features

- ✅ Add new movies and TV shows with detailed information
- ✅ View all entries in a responsive table format
- ✅ Infinite scroll for seamless browsing
- ✅ Edit existing entries with pre-filled forms
- ✅ Delete entries with confirmation modal
- ✅ Form validation using Zod schema
- ✅ Toast notifications for user feedback
- ✅ Responsive design for all screen sizes
- ✅ Modern UI with TailwindCSS

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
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

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # React components
│   ├── MediaForm.tsx   # Add/Edit form modal
│   ├── MediaTable.tsx  # Data table with infinite scroll
│   └── DeleteConfirmModal.tsx # Delete confirmation
├── hooks/              # Custom React hooks
│   └── useInfiniteScroll.ts # Infinite scroll logic
├── services/           # API services
│   └── api.ts         # Axios configuration and endpoints
├── types/             # TypeScript type definitions
│   └── index.ts       # Media entry interfaces
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles with TailwindCSS
```

## API Integration

The frontend expects a backend API running on `http://localhost:5000` with the following endpoints:

- `GET /api/media?page=1&limit=20` - Get paginated media entries
- `POST /api/media` - Create new media entry
- `PUT /api/media/:id` - Update existing media entry
- `DELETE /api/media/:id` - Delete media entry

## Form Fields

Each media entry includes:
- **Title** - Name of the movie/TV show
- **Type** - Movie or TV Show
- **Director** - Director name
- **Budget** - Production budget
- **Location** - Filming location
- **Duration** - Runtime (e.g., "148 min" or "49 min/ep")
- **Year/Time** - Release year or time period

## Features in Detail

### Infinite Scroll
- Automatically loads more entries as you scroll to the bottom
- Shows loading indicator during fetch
- Handles end of data gracefully

### Form Validation
- Real-time validation using Zod schema
- Required field validation
- User-friendly error messages

### Responsive Design
- Mobile-first approach
- Responsive table that scrolls horizontally on small screens
- Touch-friendly buttons and interactions

### State Management
- Efficient state updates for CRUD operations
- Optimistic UI updates where appropriate
- Error handling with user feedback

## Customization

### Styling
- Modify `tailwind.config.js` to customize the design system
- Update component styles in individual component files
- Global styles can be modified in `src/index.css`

### API Configuration
- Update the `API_BASE_URL` in `src/services/api.ts` to point to your backend
- Modify API endpoints as needed

### Form Fields
- Add or remove fields by updating the interfaces in `src/types/index.ts`
- Update the form schema in `MediaForm.tsx`
- Modify the table columns in `MediaTable.tsx`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.

## Deployment

This app can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Make sure to update the API base URL for production deployment.