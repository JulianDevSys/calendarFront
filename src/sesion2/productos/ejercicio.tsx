import { useState } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

const products: Product[] = [
  { id: "1", name: "Mouse", price: 20, quantity: 3, category: "Accesorios" },
  { id: "2", name: "Teclado", price: 50, quantity: 10, category: "Accesorios" },
  { id: "3", name: "Monitor", price: 200, quantity: 2, category: "Pantallas" },
  { id: "4", name: "Laptop", price: 1500, quantity: 5, category: "Computadoras" },
  { id: "5", name: "Cable HDMI", price: 10, quantity: 12, category: "Accesorios" },
];

export default function Ejercicio() {
  const [stockProducts, setStockProducts] = useState<Product[]>([]);
  const [showLowStock, setShowLowStock] = useState(false);

  const toggleLowStockProducts = () => {
    if (!showLowStock) {
      const filtered = products.filter((p) => p.quantity < 5);
      setStockProducts(filtered);
    } else {
      setStockProducts([]);
    }
    setShowLowStock(!showLowStock);
  };

  const getInventoryValue = () => {
    return products.reduce((acc, product) => acc + product.price * product.quantity, 0);
  };

  const groupByCategory = (): Record<string, Product[]> => {
    return products.reduce((acc, product) => {
      const category = product.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(product);
      return acc;
    }, {} as Record<string, Product[]>);
  };

  const groupedProducts = groupByCategory();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ color: "#333", fontSize: "28px", marginBottom: "10px" }}>
        Inventario
      </h1>

      <h2 style={{ color: "#555" }}>
        Total inventario: <span style={{ color: "#009688" }}>${getInventoryValue()}</span>
      </h2>

      <button
        onClick={toggleLowStockProducts}
        style={{
          margin: "10px 0",
          padding: "8px 16px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        {showLowStock ? "Ocultar productos con poco stock" : "Mostrar productos con poco stock"}
      </button>

      {showLowStock && stockProducts.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ color: "#e53935" }}>Productos con poco stock</h3>
          {stockProducts.map((sp) => (
            <div
              key={sp.id}
              style={{
                background: "#ffeaea",
                padding: "10px",
                borderRadius: "6px",
                marginBottom: "10px",
              }}
            >
              <strong>{sp.name}</strong> – Stock: {sp.quantity}
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: "30px" }}>
        <h2 style={{ color: "#444", borderBottom: "1px solid #ccc", paddingBottom: "5px" }}>
          Productos por categoría
        </h2>

        {Object.keys(groupedProducts).map((category) => (
          <div key={category} style={{ marginTop: "20px" }}>
            <h3 style={{ color: "#3f51b5" }}>{category}</h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "10px",
              }}
            >
              {groupedProducts[category].map((product) => (
                <div
                  key={product.id}
                  style={{
                    background: "#f1f1f1",
                    borderRadius: "8px",
                    padding: "12px",
                    minWidth: "150px",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  }}
                >
                  <h4 style={{ margin: "0 0 6px" }}>{product.name}</h4>
                  <p style={{ margin: "4px 0" }}>
                    💰 ${product.price} – 🧮 {product.quantity} unidades
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
