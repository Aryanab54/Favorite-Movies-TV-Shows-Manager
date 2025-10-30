import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import { CreateMediaEntry, MediaEntry } from '../types';

const mediaSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title too long'),
  type: z.enum(['MOVIE', 'TV_SHOW']),
  director: z.string().min(1, 'Director is required').max(255, 'Director name too long'),
  budget: z.string().min(1, 'Budget is required').max(100, 'Budget description too long'),
  location: z.string().min(1, 'Location is required').max(255, 'Location description too long'),
  duration: z.string().min(1, 'Duration is required').max(100, 'Duration description too long'),
  year: z.string().min(1, 'Year/Time is required').max(50, 'Year/Time description too long'),
});

interface MediaFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateMediaEntry) => void;
  initialData?: MediaEntry;
  title: string;
}

export const MediaForm: React.FC<MediaFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateMediaEntry>({
    resolver: zodResolver(mediaSchema),
    defaultValues: initialData || {
      title: '',
      type: 'MOVIE',
      director: '',
      budget: '',
      location: '',
      duration: '',
      year: '',
    },
  });

  React.useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  const handleFormSubmit = (data: CreateMediaEntry) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      formData.append(key, data[key as keyof CreateMediaEntry]);
    });
    
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput?.files?.[0]) {
      formData.append('poster', fileInput.files[0]);
    }
    
    onSubmit(formData as any);
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md my-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-3 sm:space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              {...register('title')}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter title"
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select {...register('type')} className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors">
              <option value="MOVIE">Movie</option>
              <option value="TV_SHOW">TV Show</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Director</label>
            <input
              {...register('director')}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter director"
            />
            {errors.director && <p className="text-red-500 text-sm">{errors.director.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Budget</label>
            <input
              {...register('budget')}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="e.g., $160M"
            />
            {errors.budget && <p className="text-red-500 text-sm">{errors.budget.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input
              {...register('location')}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Enter filming location"
            />
            {errors.location && <p className="text-red-500 text-sm">{errors.location.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Duration</label>
            <input
              {...register('duration')}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="e.g., 148 min or 49 min/ep"
            />
            {errors.duration && <p className="text-red-500 text-sm">{errors.duration.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Year/Time</label>
            <input
              {...register('year')}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="e.g., 2010 or 2008-2013"
            />
            {errors.year && <p className="text-red-500 text-sm">{errors.year.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Poster Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              name="poster"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
            >
              {initialData ? 'Update' : 'Add'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};