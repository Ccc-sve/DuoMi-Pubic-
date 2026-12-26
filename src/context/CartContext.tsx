import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { CartItem, ProductId } from '../types';
import { PRODUCT_BY_ID, formatRM } from '../data/products';
import { useI18n } from '../i18n';

const STORAGE_KEY = 'duomi-cart-v1';
export const MAX_QUANTITY = 10;

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'add'; productId: ProductId; quantity?: number }
  | { type: 'remove'; productId: ProductId }
  | { type: 'setQuantity'; productId: ProductId; quantity: number }
  | { type: 'clear' }
  | { type: 'replace'; items: CartItem[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const existing = state.items.find((item) => item.productId === action.productId);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === action.productId
              ? {
                  ...item,
                  quantity: Math.min(
                    MAX_QUANTITY,
                    item.quantity + (action.quantity ?? 1)
                  ),
                }
              : item
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { productId: action.productId, quantity: Math.min(MAX_QUANTITY, action.quantity ?? 1) },
        ],
      };
    }
    case 'remove':
      return { items: state.items.filter((item) => item.productId !== action.productId) };
    case 'setQuantity':
      if (action.quantity <= 0) {
        return { items: state.items.filter((item) => item.productId !== action.productId) };
      }
      return {
        items: state.items.map((item) =>
          item.productId === action.productId
            ? { ...item, quantity: Math.min(MAX_QUANTITY, action.quantity) }
            : item
        ),
      };
    case 'clear':
      return { items: [] };
    case 'replace':
      return { items: action.items };
    default:
      return state;
  }
}

/** Keep only well-formed entries (unknown products, zero or bad quantities are dropped). */
function sanitizeItems(raw: unknown): CartItem[] {
  if (!raw || typeof raw !== 'object' || !Array.isArray((raw as CartState).items)) {
    return [];
  }
  return (raw as CartState).items.filter(
    (item): item is CartItem =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.productId === 'string' &&
      item.productId in PRODUCT_BY_ID &&
      typeof item.quantity === 'number' &&
      Number.isFinite(item.quantity) &&
      item.quantity > 0
  );
}

/** Read the saved cart, ignoring malformed data from older versions. */
function loadInitialState(): CartState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    return { items: sanitizeItems(JSON.parse(raw)) };
  } catch {
    return { items: [] };
  }
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  subtotalLabel: string;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (productId: ProductId, quantity?: number) => void;
  removeFromCart: (productId: ProductId) => void;
  setQuantity: (productId: ProductId, quantity: number) => void;
  clearCart: () => void;
  /** Message for the screen-reader live region. */
  announcement: { id: number; text: string } | null;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialState);
  const [isOpen, setIsOpen] = useState(false);
  const [announcement, setAnnouncement] = useState<{ id: number; text: string } | null>(null);
  const { t } = useI18n();

  // Persist the cart so it survives page refreshes and browser restarts.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable (private mode, quota) — the in-memory cart still works.
    }
  }, [state]);

  // Keep every open tab in sync: when another tab changes the saved cart,
  // adopt its state instead of letting a stale tab write its old copy back.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      if (event.newValue === null) {
        dispatch({ type: 'clear' });
        return;
      }
      try {
        dispatch({ type: 'replace', items: sanitizeItems(JSON.parse(event.newValue)) });
      } catch {
        // Unparseable data — keep the current in-memory cart.
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const count = useMemo(
    () => state.items.reduce((total, item) => total + item.quantity, 0),
    [state.items]
  );

  const subtotal = useMemo(
    () =>
      state.items.reduce(
        (total, item) => total + (PRODUCT_BY_ID[item.productId]?.price ?? 0) * item.quantity,
        0
      ),
    [state.items]
  );

  const addToCart = useCallback(
    (productId: ProductId, quantity?: number) => {
      dispatch({ type: 'add', productId, quantity });
      const product = PRODUCT_BY_ID[productId];
      setAnnouncement({
        id: Date.now(),
        text: t('card.announce', { name: product?.name ?? 'Product' }),
      });
    },
    [t]
  );

  const removeFromCart = useCallback((productId: ProductId) => {
    dispatch({ type: 'remove', productId });
  }, []);

  const setQuantity = useCallback((productId: ProductId, quantity: number) => {
    dispatch({ type: 'setQuantity', productId, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'clear' });
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value: CartContextValue = {
    items: state.items,
    count,
    subtotal,
    subtotalLabel: formatRM(subtotal),
    isOpen,
    openCart,
    closeCart,
    addToCart,
    removeFromCart,
    setQuantity,
    clearCart,
    announcement,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a <CartProvider>.');
  }
  return context;
}
