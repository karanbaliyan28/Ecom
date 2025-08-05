import create from 'zustand'

const useStore = create((set, get) => ({
  cart: [],
  wishlist: [],
  products: [],
  loading: true,
  actionLoading: false,
  error: '',

  setError: (error) => set({ error }),
  clearError: () => set({ error: '' }),

  // Loading Functions
  setLoading: (loading) => set({ loading }),
  setActionLoading: (loading) => set({ actionLoading: loading }),

  // Cart Functions
  setCart: (cart) => set({ cart }),
  addToCart: async (productId, quantity = 1) => {
    try {
      set({ actionLoading: true, error: '' });
      // Simulate API call
      const updatedCart = [...get().cart, { productId, quantity }];
      set({ cart: updatedCart });
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ actionLoading: false });
    }
  },

  // Wishlist Functions
  setWishlist: (wishlist) => set({ wishlist }),
  addToWishlist: async (productId) => {
    try {
      set({ actionLoading: true, error: '' });
      // Simulate API call
      const updatedWishlist = [...get().wishlist, productId];
      set({ wishlist: updatedWishlist });
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ actionLoading: false });
    }
  },

  // Product Functions
  setProducts: (products) => set({ products }),
  fetchProducts: async () => {
    try {
      set({ loading: true, error: '' });
      // Simulate API call
      const products = await new Promise((resolve) => 
        setTimeout(() => resolve([{ id: 1, name: "Sample Product" }]), 1000)
      );
      set({ products });
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  }
}));

export default useStore;

