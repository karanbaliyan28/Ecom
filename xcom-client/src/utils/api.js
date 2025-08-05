// src/utils/api.js

// Define the base path for all API calls to trigger the proxy
const API_BASE_URL = "/api";

// --- HELPER FUNCTIONS ---

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem("token");
};

// Create headers with auth token
const createHeaders = (includeAuth = true) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return headers;
};

// Handle API response
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `HTTP error! status: ${response.status}`
    );
  }
  return response.json();
};

// --- API MODULES ---

// Authentication API
export const authAPI = {
  // Login user
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: createHeaders(false), // No auth needed for login
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(response);
  },

  // Register user
  signup: async (username, email, password, adminCode = '') => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: createHeaders(false), // No auth needed for signup
      body: JSON.stringify({ username, email, password, adminCode }),
    });
    return handleResponse(response);
  },
};

export const productsAPI = {
  // Get all products (public)
  getAll: async () => {
    // Note: No auth header needed for public routes
    const response = await fetch(`${API_BASE_URL}/products`, {
      headers: createHeaders(false),
    });
    return handleResponse(response);
  },

  // Create new product (admin only)
  create: async (productData) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: "POST",
      headers: createHeaders(true),
      body: JSON.stringify(productData),
    });
    return handleResponse(response);
  },

  // Update product (admin only)
  update: async (productId, productData) => {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
      method: "PUT",
      headers: createHeaders(true),
      body: JSON.stringify(productData),
    });
    return handleResponse(response);
  },

  // Delete product (admin only)
  delete: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
      method: "DELETE",
      headers: createHeaders(true),
    });
    return handleResponse(response);
  },
};

export const cartAPI = {
  getCart: async () => {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      headers: createHeaders(true),
    });
    return handleResponse(response);
  },

  addToCart: async (productId, quantity = 1) => {
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
      method: "POST",
      headers: createHeaders(true),
      body: JSON.stringify({ productId, quantity }),
    });
    return handleResponse(response);
  },

  updateCartItem: async (productId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/cart/update`, {
      method: "PUT",
      headers: createHeaders(true),
      body: JSON.stringify({ productId, quantity }),
    });
    return handleResponse(response);
  },

  removeFromCart: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/cart/remove`, {
      method: "DELETE",
      headers: createHeaders(true),
      body: JSON.stringify({ productId }),
    });
    return handleResponse(response);
  },

  clearCart: async () => {
    const response = await fetch(`${API_BASE_URL}/cart/clear`, {
      method: "DELETE",
      headers: createHeaders(true),
    });
    return handleResponse(response);
  },
};

export const wishlistAPI = {
  getWishlist: async () => {
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      headers: createHeaders(true),
    });
    return handleResponse(response);
  },

  addToWishlist: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/wishlist/add`, {
      method: "POST",
      headers: createHeaders(true),
      body: JSON.stringify({ productId }),
    });
    return handleResponse(response);
  },

  removeFromWishlist: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/wishlist/remove`, {
      method: "DELETE",
      headers: createHeaders(true),
      body: JSON.stringify({ productId }),
    });
    return handleResponse(response);
  },
};

export const checkoutAPI = {
  createCheckout: async (shippingInfo) => {
    const response = await fetch(`${API_BASE_URL}/checkout`, {
      method: "POST",
      headers: createHeaders(true),
      body: JSON.stringify({ shippingInfo }),
    });
    return handleResponse(response);
  },
};
