// src/hooks/useProducts.js
import { useState, useEffect, useCallback } from "react";
import { productsAPI } from "../utils/api";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await productsAPI.getAll();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add new product
  const addProduct = async (productData) => {
    try {
      setActionLoading(true);
      setError("");

      // Validate required fields
      const requiredFields = [
        "name",
        "price",
        "category",
        "imgUrl",
        "availability",
      ];
      for (const field of requiredFields) {
        if (!productData[field]) {
          throw new Error(`${field} is required`);
        }
      }

      // Convert data types
      const formattedData = {
        ...productData,
        price: parseFloat(productData.price),
        availability: parseInt(productData.availability),
      };

      const newProduct = await productsAPI.create(formattedData);
      setProducts((prev) => [...prev, newProduct]);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  // Update product
  const updateProduct = async (productId, productData) => {
    try {
      setActionLoading(true);
      setError("");

      // Validate required fields
      const requiredFields = [
        "name",
        "price",
        "category",
        "imgUrl",
        "availability",
      ];
      for (const field of requiredFields) {
        if (!productData[field]) {
          throw new Error(`${field} is required`);
        }
      }

      // Convert data types
      const formattedData = {
        ...productData,
        price: parseFloat(productData.price),
        availability: parseInt(productData.availability),
      };

      const updatedProduct = await productsAPI.update(productId, formattedData);
      setProducts((prev) =>
        prev.map((p) => (p._id === productId ? updatedProduct : p))
      );
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  // Delete product
  const deleteProduct = async (productId) => {
    try {
      setActionLoading(true);
      setError("");

      await productsAPI.delete(productId);
      setProducts((prev) => prev.filter((p) => p._id !== productId));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  // Clear error
  const clearError = () => setError("");

  // Initial fetch
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    loading,
    actionLoading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    refreshProducts: fetchProducts,
    clearError,
  };
};
