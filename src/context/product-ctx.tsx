import {
  createContext,
  useContext,
  useReducer,
  type PropsWithChildren,
} from 'react';
import type { Product } from '../types/product';

type ProductContextState = {
  products: Product[];
  cartItems: Product[];
  discountCode: string;
  discountApplied: boolean;
};

type ProductContextType = ProductContextState & {
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  applyDiscount: (code: string) => void;
  getTotalAmount: () => number;
  getDiscountedTotal: () => number;
};

type Action =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_DISCOUNT'; payload: string };

const ProductCtx = createContext<ProductContextType | null>(null);

const productsReducer = (
  state: ProductContextState,
  action: Action
): ProductContextState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const newProduct = action.payload;
      const existingItemIndex = state.cartItems.findIndex(
        (item) => item.key === newProduct.key
      );

      if (existingItemIndex !== -1) {
        // Increase quantity of existing item
        const updatedCartItems = state.cartItems.map((item, idx) =>
          idx === existingItemIndex ? { ...item, qty: item.qty + 1 } : item
        );
        return { ...state, cartItems: updatedCartItems };
      } else {
        return {
          ...state,
          cartItems: [...state.cartItems, { ...newProduct, qty: 1 }],
        };
      }
    }
    case 'REMOVE_FROM_CART': {
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.key !== action.payload
        ),
      };
    }
    case 'CLEAR_CART': {
      return { ...state, cartItems: [] };
    }
    case 'APPLY_DISCOUNT': {
      const code = action.payload;
      const isValidCode = code === 'SAVE10';
      return {
        ...state,
        discountCode: code,
        discountApplied: isValidCode,
      };
    }
    default:
      return state;
  }
};
const ProductProvider = ({ children }: PropsWithChildren) => {
  const initialState: ProductContextState = {
    products: [
      { key: '1', name: 'Notebook', price: 50, qty: 1 },
      { key: '2', name: 'Pen', price: 70, qty: 1 },
      { key: '3', name: 'Backpack', price: 100, qty: 1 },
    ],
    cartItems: [],
    discountCode: '',
    discountApplied: false,
  };

  const [state, dispatch] = useReducer(productsReducer, initialState);

  const addToCart = (product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeFromCart = (id: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const applyDiscount = (code: string) => {
    dispatch({ type: 'APPLY_DISCOUNT', payload: code });
  };

  const getTotalAmount = () => {
    return state.cartItems.reduce(
      (total, item) => total + item.price * item.qty,
      0
    );
  };

  const getDiscountedTotal = () => {
    const total = getTotalAmount();
    return state.discountApplied ? total * 0.9 : total;
  };

  const contextValue: ProductContextType = {
    ...state,
    addToCart,
    removeFromCart,
    applyDiscount,
    getTotalAmount,
    getDiscountedTotal,
  };

  return (
    <ProductCtx.Provider value={contextValue}>{children}</ProductCtx.Provider>
  );
};

export const useProductCtx = () => {
  const ctx = useContext(ProductCtx);
  if (!ctx) {
    throw new Error('Component needs to be used within a Provider');
  }
  return ctx;
};
export default ProductProvider;
