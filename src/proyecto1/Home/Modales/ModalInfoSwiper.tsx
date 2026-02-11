import { useState } from "react";
import { UseCart } from "../../../contextos/CartContext";
import type { ProductoProyecto1 } from "../../interfaces";

interface PropsModal {
  selectDatos: ProductoProyecto1;
  close: () => void;
}

export default function ModalInfoSwiper({ selectDatos, close }: PropsModal) {
  const { addCart, cart } = UseCart();

  const productoEnCarrito = cart.find((p) => p.id === selectDatos.id);
  const cantidadEnCarrito = productoEnCarrito?.quantity || 0;

  const cantidadDisponible = selectDatos.stock - cantidadEnCarrito;
  const [cantidad, setCantidad] = useState(() =>
    Math.max(0, Math.min(1, cantidadDisponible))
  );

  const handleAddToCart = () => {
    if (cantidad <= 0) return;
    addCart(selectDatos, cantidad);
    close();
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.7)", display: "flex",
      justifyContent: "center", alignItems: "center", zIndex: 9999
    }}>
      <div style={{
        backgroundColor: "#fff", padding: "2rem", borderRadius: "12px",
        width: "90%", maxWidth: "500px", boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
        position: "relative"
      }}>
        <button
          onClick={close}
          style={{
            position: "absolute", top: "10px", right: "10px", background: "red",
            color: "white", border: "none", borderRadius: "50%", width: "30px",
            height: "30px", cursor: "pointer"
          }}
        >✕</button>

        <h2 style={{ marginBottom: "1rem" }}>{selectDatos?.nombre}</h2>
        <img
          src={selectDatos?.imagen}
          alt={selectDatos?.nombre}
          style={{
            width: "100%", height: "250px", objectFit: "cover",
            borderRadius: "10px", marginBottom: "1rem"
          }}
        />

        <p><strong>Descripción:</strong> {selectDatos?.descripcion}</p>
        <p><strong>Precio:</strong> ${selectDatos?.precio}</p>
        <p><strong>Categoría:</strong> {selectDatos?.categoria}</p>
        <p><strong>Destacado:</strong> {selectDatos?.destacado ? "Sí" : "No"}</p>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "1rem" }}>
          <button
            onClick={() => setCantidad((prev) => Math.max(1, prev - 1))}
            disabled={cantidad <= 1}
          >-</button>

          <span>{cantidad}</span>

          <button
            onClick={() => setCantidad((prev) => Math.min(cantidadDisponible, prev + 1))}
            disabled={cantidad >= cantidadDisponible}
          >+</button>
        </div>

        <button
          onClick={handleAddToCart}
          style={{ marginTop: "1rem" }}
          disabled={cantidadDisponible <= 0}
        >
          Agregar al carrito
        </button>

        {cantidadDisponible <= 0 && (
          <p style={{ color: "red", marginTop: "0.5rem" }}>
            Ya agregaste el máximo disponible de este producto.
          </p>
        )}
      </div>
    </div>
  );
}
