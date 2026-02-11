import { UseCart } from "../../../contextos/CartContext";

export default function ModalCarrito({ close }: { close: () => void }) {
  const { cart, total } = UseCart();

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(0,0,0,0.6)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999,
      color:"black",
    }}>
      <div style={{
        background: "#fff",
        padding: "2rem",
        borderRadius: "12px",
        width: "400px",
        maxHeight: "80vh",
        overflowY: "auto"
      }}>
        <h2>🛒 Tu carrito</h2>
        {cart.length === 0 ? (
          <p>No hay productos</p>
        ) : (
          <>
            <ul>
              {cart.map((p) => (
                <li key={p.id} style={{ marginBottom: "1rem" }}>
                  <strong>{p.nombre}</strong> x {p.quantity} = ${p.precio * p.quantity}
                </li>
              ))}
            </ul>
            <h3>Total: ${total}</h3>
          </>
        )}
        <button onClick={close} style={{ marginTop: "1rem" }}>Cerrar</button>
      </div>
    </div>
  );
}
