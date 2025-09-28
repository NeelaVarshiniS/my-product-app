import { useState } from 'react';
import api from '../services/api';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async (limit) => {
    setLoading(true);
    try {
      const url = limit ? `/products?limit=${limit}` : '/products';
      const res = await api.get(url);
      setProducts(res.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  return { products, setProducts, fetchProducts, loading, error };
};