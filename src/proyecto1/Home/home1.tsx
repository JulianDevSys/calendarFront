import { useTheme } from "../../contextos/themeContext";
import BestProducts from "./Destacados/bestProducts";
import VistaProductos from "./productos/productos";


export default function home1() { 

const {theme, toggleTheme}=useTheme()

  const styles = {
    claro: {
      backgroundColor: "#ffffff",
      color: "#000000",
    },
    oscuro: {
      backgroundColor: "#1e1e1e",
      color: "white",
    },
  };

  return (
    <div style={styles[theme]}>


      <section >
        <BestProducts/>
      </section>

      <section>
        <VistaProductos/>
      </section>
      <button onClick={toggleTheme}>
        Tema actual: {theme === "claro" ? "Claro ☀️" : "Oscuro 🌙"}
      </button>

      </div>
  );
}