import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState, Product, User } from '#/types';

interface AppStore extends AppState {
  // User actions
  setUser: (user: User | null) => void;
  updateUser: (userData: Partial<User>) => void;
  updateBalance: (amount: number) => void;
  
  // Cart actions
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
  
  // Favorites actions
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  clearFavorites: () => void;
  
  // Comparison actions
  addToComparison: (product: Product) => void;
  removeFromComparison: (productId: string) => void;
  clearComparison: () => void;
  isInComparison: (productId: string) => boolean;
  
  // UI state actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      cart: [],
      favorites: [],
      comparison: [],
      isLoading: false,
      error: null,
      
      // User actions
      setUser: (user) => set({ user }),
      
      updateUser: (userData) => set((state) => ({
        user: state.user ? { ...state.user, ...userData } : null
      })),
      
      updateBalance: (amount) => set((state) => ({
        user: state.user ? { ...state.user, balance: state.user.balance + amount } : null
      })),
      
      // Cart actions
      addToCart: (product, quantity = 1) => set((state) => {
        const existingItem = state.cart.find(item => item.product.id === product.id);
        
        if (existingItem) {
          return {
            cart: state.cart.map(item =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          };
        }
        
        return {
          cart: [...state.cart, {
            product,
            quantity,
            addedAt: new Date().toISOString()
          }]
        };
      }),
      
      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter(item => item.product.id !== productId)
      })),
      
      updateCartQuantity: (productId, quantity) => set((state) => {
        if (quantity <= 0) {
          return { cart: state.cart.filter(item => item.product.id !== productId) };
        }
        
        return {
          cart: state.cart.map(item =>
            item.product.id === productId
              ? { ...item, quantity }
              : item
          )
        };
      }),
      
      clearCart: () => set({ cart: [] }),
      
      getCartTotal: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      },
      
      getCartItemsCount: () => {
        const { cart } = get();
        return cart.reduce((count, item) => count + item.quantity, 0);
      },
      
      // Favorites actions
      toggleFavorite: (productId) => set((state) => {
        const isFav = state.favorites.includes(productId);
        return {
          favorites: isFav
            ? state.favorites.filter(id => id !== productId)
            : [...state.favorites, productId]
        };
      }),
      
      isFavorite: (productId) => {
        const { favorites } = get();
        return favorites.includes(productId);
      },
      
      clearFavorites: () => set({ favorites: [] }),
      
      // Comparison actions
      addToComparison: (product) => set((state) => {
        if (state.comparison.length >= 4) {
          return state; // Limit to 4 items for comparison
        }
        
        if (state.comparison.some(item => item.product.id === product.id)) {
          return state; // Already in comparison
        }
        
        return {
          comparison: [...state.comparison, {
            product,
            addedAt: new Date().toISOString()
          }]
        };
      }),
      
      removeFromComparison: (productId) => set((state) => ({
        comparison: state.comparison.filter(item => item.product.id !== productId)
      })),
      
      clearComparison: () => set({ comparison: [] }),
      
      isInComparison: (productId) => {
        const { comparison } = get();
        return comparison.some(item => item.product.id === productId);
      },
      
      // UI state actions
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error })
    }),
    {
      name: 'stickers-shop-storage',
      partialize: (state) => ({
        user: state.user,
        cart: state.cart,
        favorites: state.favorites,
        comparison: state.comparison
      })
    }
  )
);

export default useAppStore;