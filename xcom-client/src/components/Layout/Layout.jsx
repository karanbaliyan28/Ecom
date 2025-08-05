// src/components/layout/Layout.js
import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import useStore from "../../store/useStore";
import { toast } from "sonner";

const Layout = () => {
  const {
    fetchCartAndWishlist,
    fetchProducts,
    error,
    clearError,
    user
  } = useStore();

  // Initialize data when layout mounts
  useEffect(() => {
    const initializeData = async () => {
      try {
        if (user) {
          await fetchCartAndWishlist();
        }
        await fetchProducts();
      } catch (err) {
        console.error('Failed to initialize data:', err);
        toast.error('Failed to load initial data');
      }
    };

    initializeData();
  }, [fetchCartAndWishlist, fetchProducts, user]);

  // Show error toast when error occurs
  useEffect(() => {
    if (error) {
      toast.error(error);
      // Auto-clear error after showing toast
      const timer = setTimeout(() => {
        clearError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
