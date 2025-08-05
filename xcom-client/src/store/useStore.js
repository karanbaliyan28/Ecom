// src/store/useStore.js
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { cartAPI, wishlistAPI, checkoutAPI } from '../utils/cartWishlistApi';
import { productsAPI, authAPI } from '../utils/api';

const useStore = create()(
  devtools(
    persist(
      (set, get) => ({
        // State
        cart: [],
        wishlist: [],
        products: [],
        user: null,
        loading: true,
        actionLoading: false,
        error: '',

        // Basic actions
        setError: (error) => set({ error }),
        clearError: () => set({ error: '' }),
        setLoading: (loading) => set({ loading }),
        setActionLoading: (loading) => set({ actionLoading: loading }),

        // Auth actions
        setUser: (user) => set({ user }),
        logout: () => {
          // Clear localStorage
          localStorage.removeItem('token');
          localStorage.removeItem('currentUser');
          // Clear store state
          set({ user: null, cart: [], wishlist: [] });
        },

        // Login function
        login: async (email, password) => {
          try {
            set({ actionLoading: true, error: '' });
            const data = await authAPI.login(email, password);
            
            // Store token and user data
            localStorage.setItem('token', data.token);
            localStorage.setItem('currentUser', JSON.stringify(data.user));
            
            // Update store state
            set({ user: data.user });
            
            return { success: true, data };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        // Signup function
        signup: async (username, email, password, adminCode = '') => {
          try {
            set({ actionLoading: true, error: '' });
            const data = await authAPI.signup(username, email, password, adminCode);
            
            return { success: true, data };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        // Products actions
        setProducts: (products) => set({ products }),
        
        fetchProducts: async () => {
          try {
            set({ loading: true, error: '' });
            const data = await productsAPI.getAll();
            set({ products: data });
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ loading: false });
          }
        },

        addProduct: async (productData) => {
          try {
            set({ actionLoading: true, error: '' });

            // Validate required fields
            const requiredFields = ['name', 'price', 'category', 'imgUrl', 'availability'];
            for (const field of requiredFields) {
              if (!productData[field]) {
                throw new Error(`${field} is required`);
              }
            }

            // Format data
            const formattedData = {
              ...productData,
              price: parseFloat(productData.price),
              availability: parseInt(productData.availability),
            };

            const newProduct = await productsAPI.create(formattedData);
            set(state => ({ products: [...state.products, newProduct] }));
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        updateProduct: async (productId, productData) => {
          try {
            set({ actionLoading: true, error: '' });

            // Validate required fields
            const requiredFields = ['name', 'price', 'category', 'imgUrl', 'availability'];
            for (const field of requiredFields) {
              if (!productData[field]) {
                throw new Error(`${field} is required`);
              }
            }

            // Format data
            const formattedData = {
              ...productData,
              price: parseFloat(productData.price),
              availability: parseInt(productData.availability),
            };

            const updatedProduct = await productsAPI.update(productId, formattedData);
            set(state => ({
              products: state.products.map(p => p._id === productId ? updatedProduct : p)
            }));
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        deleteProduct: async (productId) => {
          try {
            set({ actionLoading: true, error: '' });
            await productsAPI.delete(productId);
            set(state => ({
              products: state.products.filter(p => p._id !== productId)
            }));
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        // Cart actions
        setCart: (cart) => set({ cart }),

        fetchCartAndWishlist: async () => {
          try {
            set({ loading: true, error: '' });
            const [cartData, wishlistData] = await Promise.all([
              cartAPI.getCart(),
              wishlistAPI.getWishlist(),
            ]);
            set({ 
              cart: cartData.items || [], 
              wishlist: wishlistData.items || [] 
            });
          } catch (err) {
            set({ error: err.message });
          } finally {
            set({ loading: false });
          }
        },

        addToCart: async (productId, quantity = 1) => {
          try {
            set({ actionLoading: true, error: '' });
            const updatedCart = await cartAPI.addToCart(productId, quantity);
            set({ cart: updatedCart.items || [] });
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        updateCartQuantity: async (productId, quantity) => {
          try {
            set({ actionLoading: true, error: '' });
            
            if (quantity <= 0) {
              return await get().removeFromCart(productId);
            }

            const updatedCart = await cartAPI.updateCartItem(productId, quantity);
            set({ cart: updatedCart.items || [] });
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        removeFromCart: async (productId) => {
          try {
            set({ actionLoading: true, error: '' });
            const updatedCart = await cartAPI.removeFromCart(productId);
            set({ cart: updatedCart.items || [] });
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        clearCart: async () => {
          try {
            set({ actionLoading: true, error: '' });
            await cartAPI.clearCart();
            set({ cart: [] });
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        // Wishlist actions
        setWishlist: (wishlist) => set({ wishlist }),

        addToWishlist: async (productId) => {
          try {
            set({ actionLoading: true, error: '' });
            const updatedWishlist = await wishlistAPI.addToWishlist(productId);
            set({ wishlist: updatedWishlist.items || [] });
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        removeFromWishlist: async (productId) => {
          try {
            set({ actionLoading: true, error: '' });
            const updatedWishlist = await wishlistAPI.removeFromWishlist(productId);
            set({ wishlist: updatedWishlist.items || [] });
            return { success: true };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        // Checkout
        checkout: async (shippingInfo) => {
          try {
            set({ actionLoading: true, error: '' });
            const checkoutData = await checkoutAPI.createCheckout(get().cart, shippingInfo);
            set({ cart: [] }); // Clear cart after successful checkout
            return { success: true, data: checkoutData };
          } catch (err) {
            set({ error: err.message });
            return { success: false, error: err.message };
          } finally {
            set({ actionLoading: false });
          }
        },

        // Utility functions
        isInWishlist: (productId) => {
          const { wishlist } = get();
          return wishlist.some(
            (item) => item.productId === productId || item._id === productId
          );
        },

        getCartTotal: () => {
          const { cart } = get();
          return cart.reduce((total, item) => {
            // Handle both possible structures: item.productId.price or item.product.price or item.price
            const price = item.productId?.price || item.product?.price || item.price || 0;
            const quantity = item.quantity || 0;
            return total + (price * quantity);
          }, 0);
        },

        getCartItemCount: () => {
          const { cart } = get();
          return cart.reduce((total, item) => total + (item.quantity || 0), 0);
        },

        // Refresh data
        refreshData: async () => {
          const { fetchProducts, fetchCartAndWishlist } = get();
          await Promise.all([fetchProducts(), fetchCartAndWishlist()]);
        },
      }),
      {
        name: 'ecom-store',
        partialize: (state) => ({ 
          user: state.user,
          // Don't persist cart/wishlist as they should be fetched from server
        }),
      }
    ),
    {
      name: 'ecom-store',
    }
  )
);

export default useStore;
