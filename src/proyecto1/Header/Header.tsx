import { useState } from "react";
import ModalCarrito from "./ModalCart/ModalCart";
import { UseCart } from "../../contextos/CartContext";

export default function Header() {
  const [open, setOpen] = useState(false);
  const {cart}= UseCart()

  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "1rem 2rem",
      backgroundColor: "#222",
      color: "#fff",
      alignItems: "center"
    }}>
      <h1>🛍️ Mi Tienda</h1>

      <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setOpen(true)}>
        <span style={{ fontSize: "1.8rem" }}>🛒{cart.length}</span>
      </div>

      {open && <ModalCarrito close={() => setOpen(false)} />}
    </header>
  );
}
