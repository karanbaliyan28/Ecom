// src/utils/cartWishlistApi.js

const API_BASE_URL = '/api';

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Create headers with auth token
const createAuthHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };
};

// Handle API response
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Cart API functions
export const cartAPI = {
  // Get user's cart
  getCart: async () => {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      headers: createAuthHeaders(),
    });
    return handleResponse(response);
  },

  // Add item to cart
  addToCart: async (productId, quantity = 1) => {
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
      method: 'POST',
      headers: createAuthHeaders(),
      body: JSON.stringify({ productId, quantity }),
    });
    return handleResponse(response);
  },

  // Update cart item quantity
  updateCartItem: async (productId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/cart/update`, {
      method: 'PUT',
      headers: createAuthHeaders(),
      body: JSON.stringify({ productId, quantity }),
    });
    return handleResponse(response);
  },

  // Remove item from cart
  removeFromCart: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/cart/remove`, {
      method: 'DELETE',
      headers: createAuthHeaders(),
      body: JSON.stringify({ productId }),
    });
    return handleResponse(response);
  },

  // Clear entire cart
  clearCart: async () => {
    const response = await fetch(`${API_BASE_URL}/cart/clear`, {
      method: 'DELETE',
      headers: createAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Wishlist API functions
export const wishlistAPI = {
  // Get user's wishlist
  getWishlist: async () => {
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      headers: createAuthHeaders(),
    });
    return handleResponse(response);
  },

  // Add item to wishlist
  addToWishlist: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/wishlist/add`, {
      method: 'POST',
      headers: createAuthHeaders(),
      body: JSON.stringify({ productId }),
    });
    return handleResponse(response);
  },

  // Remove item from wishlist
  removeFromWishlist: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/wishlist/remove`, {
      method: 'DELETE',
      headers: createAuthHeaders(),
      body: JSON.stringify({ productId }),
    });
    return handleResponse(response);
  },
};

// Checkout API function
export const checkoutAPI = {
  // Create checkout session
  createCheckout: async (cartItems, shippingInfo) => {
    const response = await fetch(`${API_BASE_URL}/checkout`, {
      method: 'POST',
      headers: createAuthHeaders(),
      body: JSON.stringify({ cartItems, shippingInfo }),
    });
    return handleResponse(response);
  },
};