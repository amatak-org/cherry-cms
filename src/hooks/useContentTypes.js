import { useState, useEffect } from 'react';
import { contentTypes } from '../services/api';
import toast from 'react-hot-toast';

export const useContentTypes = () => {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadContentTypes = async () => {
    setLoading(true);
    try {
      const response = await contentTypes.getAll();
      setTypes(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load content types');
    } finally {
      setLoading(false);
    }
  };

  const createContentType = async (data) => {
    try {
      const response = await contentTypes.create(data);
      await loadContentTypes();
      toast.success('Content type created successfully');
      return response.data;
    } catch (err) {
      toast.error(err.error || 'Failed to create content type');
      throw err;
    }
  };

  const updateContentType = async (id, data) => {
    try {
      const response = await contentTypes.update(id, data);
      await loadContentTypes();
      toast.success('Content type updated successfully');
      return response.data;
    } catch (err) {
      toast.error(err.error || 'Failed to update content type');
      throw err;
    }
  };

  const deleteContentType = async (id) => {
    try {
      await contentTypes.delete(id);
      await loadContentTypes();
      toast.success('Content type deleted successfully');
    } catch (err) {
      toast.error(err.error || 'Failed to delete content type');
      throw err;
    }
  };

  useEffect(() => {
    loadContentTypes();
  }, []);

  return {
    types,
    loading,
    error,
    loadContentTypes,
    createContentType,
    updateContentType,
    deleteContentType
  };
};