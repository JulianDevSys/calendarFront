import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { cartReducer } from "./cartReducer";
import { useReducerWithLocalStorage } from "../proyecto1/hook/useReducerWithLocalStorage";
import type { CartItem, Producto } from "../proyecto1/interfaces";

type CartContextType = {
  cart: CartItem[];
  addCart: (product: Producto, quantity?: number) => void;
  removeCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  increment: (id: number, stock: number) => void;
  decrement: (id: number) => void;
  clearCart: () => void;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, dispatch] = useReducerWithLocalStorage<CartItem[]>(
    cartReducer,
    [],
    "cart"
  );

  const addCart = (product: Producto, quantity = 1) =>
    dispatch({ type: "ADD_ITEM", payload: { product, quantity } });

  const removeCart = (id: number) =>
    dispatch({ type: "REMOVE_ITEM", payload: { id } });

  const updateQuantity = (id: number, quantity: number) =>
    dispatch({ type: "UPDATE_ITEM", payload: { id, quantity } });

  const clearCart = () =>
    dispatch({ type: "CLEAR_CART" });

  const increment = (id: number, stock: number) =>
  dispatch({ type: "INCREMENT", payload: { id, stock } });

  const decrement = (id: number) =>
  dispatch({ type: "DECREMENT", payload: { id } });

  const total = useMemo(() => {
    return cart.reduce((sum, product) => {
      const price =
        product.descuento && product.descuento > 0
          ? product.descuento
          : product.precio;
      return sum + price * product.quantity;
    }, 0);
  }, [cart]);

  return (
    <CartContext.Provider
      value={{cart,addCart,removeCart,updateQuantity,clearCart,total,increment,decrement}}>
      {children}
    </CartContext.Provider>
  );
};

export const UseCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }
  return context;
};
