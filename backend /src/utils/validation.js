import { z } from 'zod';

export const entrySchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title too long'),
  type: z.enum(['MOVIE', 'TV_SHOW'], { required_error: 'Type must be MOVIE or TV_SHOW' }),
  director: z.string().min(1, 'Director is required').max(255, 'Director name too long'),
  budget: z.string().min(1, 'Budget is required').max(100, 'Budget description too long'),
  location: z.string().min(1, 'Location is required').max(255, 'Location description too long'),
  duration: z.string().min(1, 'Duration is required').max(100, 'Duration description too long'),
  year: z.string().min(1, 'Year/Time is required').max(50, 'Year/Time description too long'),
  poster: z.string().optional()
});

export const userSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required').max(255)
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required')
});

export const updateEntrySchema = entrySchema.partial();

export const paginationSchema = z.object({
  page: z.string().optional().transform(val => val ? parseInt(val) : 1),
  limit: z.string().optional().transform(val => val ? parseInt(val) : 10),
  search: z.string().optional(),
  type: z.enum(['MOVIE', 'TV_SHOW']).optional()
});