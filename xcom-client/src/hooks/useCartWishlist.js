// src/hooks/useCartWishlist.js
import { useState, useEffect, useCallback } from "react";
import { cartAPI, wishlistAPI, checkoutAPI } from "../utils/cartWishlistApi";

export const useCartWishlist = () => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch cart and wishlist data
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [cartData, wishlistData] = await Promise.all([
        cartAPI.getCart(),
        wishlistAPI.getWishlist(),
      ]);

      setCart(cartData.items || []);
      setWishlist(wishlistData.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Cart functions
  const addToCart = async (productId, quantity = 1) => {
    try {
      setActionLoading(true);
      setError("");

      const updatedCart = await cartAPI.addToCart(productId, quantity);
      setCart(updatedCart.items || []);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const updateCartQuantity = async (productId, quantity) => {
    try {
      setActionLoading(true);
      setError("");

      if (quantity <= 0) {
        await removeFromCart(productId);
        return { success: true };
      }

      const updatedCart = await cartAPI.updateCartItem(productId, quantity);
      setCart(updatedCart.items || []);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      setActionLoading(true);
      setError("");

      const updatedCart = await cartAPI.removeFromCart(productId);
      setCart(updatedCart.items || []);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setActionLoading(true);
      setError("");

      await cartAPI.clearCart();
      setCart([]);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  // Wishlist functions
  const addToWishlist = async (productId) => {
    try {
      setActionLoading(true);
      setError("");

      const updatedWishlist = await wishlistAPI.addToWishlist(productId);
      setWishlist(updatedWishlist.items || []);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      setActionLoading(true);
      setError("");

      const updatedWishlist = await wishlistAPI.removeFromWishlist(productId);
      setWishlist(updatedWishlist.items || []);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  // Checkout function
  const checkout = async (shippingInfo) => {
    try {
      setActionLoading(true);
      setError("");

      const checkoutData = await checkoutAPI.createCheckout(cart, shippingInfo);

      // Clear cart after successful checkout
      setCart([]);

      return { success: true, data: checkoutData };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  // Utility functions
  const isInWishlist = (productId) => {
    return wishlist.some(
      (item) => item.productId === productId || item._id === productId
    );
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.product?.price || item.price || 0;
      const quantity = item.quantity || 0;
      return total + price * quantity;
    }, 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + (item.quantity || 0), 0);
  };

  // Clear error
  const clearError = () => setError("");

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    // Data
    cart,
    wishlist,
    loading,
    actionLoading,
    error,

    // Cart functions
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,

    // Wishlist functions
    addToWishlist,
    removeFromWishlist,
    isInWishlist,

    // Checkout
    checkout,

    // Utilities
    getCartTotal,
    getCartItemCount,
    refreshData: fetchData,
    clearError,
  };
};
