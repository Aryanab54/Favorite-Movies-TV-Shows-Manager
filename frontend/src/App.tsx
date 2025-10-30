import React, { useState, useEffect, useCallback } from 'react';
import { Plus, LogOut, Search } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { MediaTable } from './components/MediaTable';
import { MediaForm } from './components/MediaForm';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { LoginForm } from './components/LoginForm';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';
import { mediaService } from './services/api';
import { MediaEntry, CreateMediaEntry } from './types';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [user, setUser] = useState<{name: string, email: string} | null>(null);
  const [entries, setEntries] = useState<MediaEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<MediaEntry | null>(null);
  const [deletingEntry, setDeletingEntry] = useState<MediaEntry | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'MOVIE' | 'TV_SHOW'>('ALL');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    setIsAuthenticated(!!token);
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const fetchEntries = useCallback(async (pageNum = 1, reset = false) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const response = await mediaService.getAll(pageNum, 20, searchTerm, filterType === 'ALL' ? undefined : filterType);
      const { entries: data, pagination } = response.data;
      
      if (reset) {
        setEntries(data);
      } else {
        setEntries(prev => [...prev, ...data]);
      }
      
      setHasMore(pagination.hasNext);
      setPage(pageNum + 1);
    } catch (error: any) {
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        handleLogout();
      } else {
        toast.error('Failed to fetch entries');
      }
    } finally {
      setLoading(false);
    }
  }, [loading, searchTerm, filterType]);

  const loadMore = useCallback(async () => {
    if (hasMore && !loading) {
      await fetchEntries(page);
    }
  }, [fetchEntries, hasMore, loading, page]);

  const [isFetching] = useInfiniteScroll(loadMore);

  useEffect(() => {
    if (isAuthenticated) {
      fetchEntries(1, true);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      setPage(1);
      setHasMore(true);
      fetchEntries(1, true);
    }
  }, [searchTerm, filterType]);

  const handleAddEntry = async (data: CreateMediaEntry) => {
    try {
      const response = await mediaService.create(data);
      setEntries(prev => [response.data, ...prev]);
      toast.success('Entry added successfully');
    } catch (error) {
      toast.error('Failed to add entry');
    }
  };

  const handleEditEntry = async (data: CreateMediaEntry) => {
    if (!editingEntry) return;
    
    try {
      const response = await mediaService.update(editingEntry.id, data);
      setEntries(prev => 
        prev.map(entry => 
          entry.id === editingEntry.id ? response.data : entry
        )
      );
      toast.success('Entry updated successfully');
      setEditingEntry(null);
    } catch (error) {
      toast.error('Failed to update entry');
    }
  };

  const handleDeleteEntry = async () => {
    if (!deletingEntry) return;
    
    try {
      await mediaService.delete(deletingEntry.id);
      setEntries(prev => prev.filter(entry => entry.id !== deletingEntry.id));
      toast.success('Entry deleted successfully');
      setDeletingEntry(null);
      setIsDeleteModalOpen(false);
    } catch (error) {
      toast.error('Failed to delete entry');
    }
  };

  const openEditForm = (entry: MediaEntry) => {
    setEditingEntry(entry);
    setIsFormOpen(true);
  };

  const openDeleteModal = (entry: MediaEntry) => {
    setDeletingEntry(entry);
    setIsDeleteModalOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingEntry(null);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingEntry(null);
  };

  const handleLogin = (token: string, userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setUser(null);
    setEntries([]);
    setPage(1);
    setHasMore(true);
    setSearchTerm('');
    setFilterType('ALL');
  };

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome, {user?.name || 'User'}!
              </h1>
              <p className="text-gray-600 mt-2">
                Manage your collection of favorite entertainment
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center gap-2"
              >
                <Plus size={20} />
                Add Entry
              </button>
              <button
                onClick={handleLogout}
                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 flex items-center gap-2"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6 bg-white rounded-lg shadow p-4">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by title or director..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as 'ALL' | 'MOVIE' | 'TV_SHOW')}
                className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="ALL">All Types</option>
                <option value="MOVIE">Movies</option>
                <option value="TV_SHOW">TV Shows</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <MediaTable
            entries={entries}
            onEdit={openEditForm}
            onDelete={openDeleteModal}
            loading={loading && entries.length === 0}
          />
        </div>

        {isFetching && entries.length > 0 && (
          <div className="text-center py-6">
            <div className="inline-flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-3"></div>
              <span className="text-gray-600">Loading more entries...</span>
            </div>
          </div>
        )}
      </div>

      <MediaForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={editingEntry ? handleEditEntry : handleAddEntry}
        initialData={editingEntry || undefined}
        title={editingEntry ? 'Edit Entry' : 'Add New Entry'}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleDeleteEntry}
        title={deletingEntry?.title || ''}
      />

      <Toaster position="top-right" />
    </div>
  );
}

export default App;