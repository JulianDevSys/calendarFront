import type { CartItem, Producto } from "../proyecto1/interfaces";


export type cartState = CartItem[];

export type cartAction =
  | { type: "ADD_ITEM"; payload: { product: Producto; quantity?: number } }
  | { type: "REMOVE_ITEM"; payload: { id: number } }
  | { type: "UPDATE_ITEM"; payload: { id: number; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "INCREMENT"; payload: { id: number; stock: number } }
  | { type: "DECREMENT"; payload: { id: number } };

export function cartReducer(cart: cartState, action: cartAction) {
  switch (action.type) {
    case "ADD_ITEM":{
      const { product, quantity = 1 } = action.payload;
      const existing = cart.find((p) => p.id === product.id);
      if (!existing)
        return [
          ...cart,
          { ...product, quantity: Math.min(quantity, product.stock)}];
      const newQuantity = Math.min(existing.quantity + quantity, product.stock);
      return cart.map((p) =>
        p.id === product.id ? { ...p, quantity: newQuantity } : p
      );}
    case "REMOVE_ITEM":{
      const {id}= action.payload;
       return cart.filter((p)=> p.id !== id)
    }
    case "UPDATE_ITEM":{
      const {id, quantity}= action.payload;
      return  cart.map((p)=> p.id=== id
      ?  {...p, quantity: Math.min(quantity, p.stock)}
      : p)
    }
    case "CLEAR_CART":
      return []

    case "INCREMENT":{
      const {id, stock}= action.payload;
      const existing = cart.find((p)=> p.id == id)
      if(!existing)
        return cart
      return cart.map((p)=> p.id === id
      ? {...p, quantity: Math.min(p.quantity +1, stock)}
      :p)
    }
    case "DECREMENT":
       return cart.map(p => p.id === action.payload.id ? { ...p, quantity: p.quantity - 1 } : p)
                 .filter(p => p.quantity > 0);

      default:
      return cart;
  }
}
