import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from 'react';
import { cartStorage } from '@/utils/storage';
import { CartItem, Product } from '@/types/product';

interface CartState {
  items: CartItem[];
  isHydrated: boolean;
  error: string | null;
}

type CartAction =
  | { type: 'HYDRATE'; items: CartItem[] }
  | { type: 'ADD'; item: CartItem }
  | { type: 'UPDATE'; productId: number; quantity: number }
  | { type: 'REMOVE'; productId: number }
  | { type: 'CLEAR' }
  | { type: 'ERROR'; message: string };

interface CartContextValue extends CartState {
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => Promise<void>;
}

const initialState: CartState = { items: [], isHydrated: false, error: null };
const CartContext = createContext<CartContextValue | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, items: action.items, isHydrated: true, error: null };
    case 'ADD': {
      const existing = state.items.find((item) => item.productId === action.item.productId);
      const items = existing
        ? state.items.map((item) =>
            item.productId === action.item.productId
              ? { ...item, quantity: Math.min(item.quantity + action.item.quantity, item.stock) }
              : item
          )
        : [...state.items, action.item];
      return { ...state, items, error: null };
    }
    case 'UPDATE':
      return {
        ...state,
        items:
          action.quantity <= 0
            ? state.items.filter((item) => item.productId !== action.productId)
            : state.items.map((item) =>
                item.productId === action.productId
                  ? { ...item, quantity: Math.min(action.quantity, item.stock) }
                  : item
              ),
        error: null,
      };
    case 'REMOVE':
      return {
        ...state,
        items: state.items.filter((item) => item.productId !== action.productId),
        error: null,
      };
    case 'CLEAR':
      return { ...state, items: [], error: null };
    case 'ERROR':
      return { ...state, error: action.message };
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    cartStorage
      .getCart()
      .then((items) => dispatch({ type: 'HYDRATE', items }))
      .catch((error: unknown) => {
        dispatch({
          type: 'ERROR',
          message: error instanceof Error ? error.message : 'Failed to load cart',
        });
        dispatch({ type: 'HYDRATE', items: [] });
      });
  }, []);

  useEffect(() => {
    if (!state.isHydrated) return;
    cartStorage.setCart(state.items).catch((error: unknown) => {
      dispatch({
        type: 'ERROR',
        message: error instanceof Error ? error.message : 'Failed to save cart',
      });
    });
  }, [state.items, state.isHydrated]);

  const addItem = useCallback((product: Product, quantity = 1) => {
    dispatch({
      type: 'ADD',
      item: {
        productId: product.id,
        title: product.title,
        thumbnail: product.thumbnail,
        price: product.price,
        discountPercentage: product.discountPercentage,
        quantity,
        stock: product.stock,
      },
    });
  }, []);
  const updateQuantity = useCallback(
    (productId: number, quantity: number) => dispatch({ type: 'UPDATE', productId, quantity }),
    []
  );
  const removeItem = useCallback(
    (productId: number) => dispatch({ type: 'REMOVE', productId }),
    []
  );
  const clearCart = useCallback(async () => {
    await cartStorage.setCart([]);
    dispatch({ type: 'CLEAR' });
  }, []);

  return (
    <CartContext.Provider
      value={{ ...state, addItem, updateQuantity, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
