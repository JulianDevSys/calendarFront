// contextos/themeContext.tsx

import { createContext, useContext, useState, type ReactNode } from "react";

// ✨ 1. Tipamos el contexto: qué información compartimos
type ThemeContextType = {
  theme: "claro" | "oscuro";           // solo estos dos valores
  toggleTheme: () => void;             // función para cambiar el tema
};

// ✨ 2. Creamos el contexto con valor inicial null (aún no hay tema definido)
const ThemeContext = createContext<ThemeContextType | null>(null);

// ✨ 3. Creamos el proveedor que va a envolver nuestra aplicación
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<"claro" | "oscuro">("claro");

  // ✨ 4. Función que alterna entre temas
  const toggleTheme = () => {
    setTheme((prev) => (prev === "claro" ? "oscuro" : "claro"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// ✨ 5. Hook personalizado para usar el contexto de forma segura
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme debe usarse dentro de un ThemeProvider");
  }
  return context;
};
