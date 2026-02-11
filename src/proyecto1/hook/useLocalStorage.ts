import { useState, useEffect } from "react";

// Hook: recibe clave (string) y un valor inicial (de tipo genérico T)
export function useLocalStorage<T>(key: string, valorInicial: T): [T, (value: T) => void] {
  // Leer desde localStorage una única vez al iniciar
/*   const storedItem = localStorage.getItem(key); */

  // Si existe el valor, lo usamos. Si no, usamos el valor inicial.
/*   const initial = storedItem ? JSON.parse(storedItem) as T : valorInicial; */

  let initial: T;

  try {
    const storedItem = localStorage.getItem(key);
    initial = storedItem ? JSON.parse(storedItem) as T : valorInicial;
  } catch (error) {
    console.warn(`Error parseando localStorage para key "${key}":`, error);
    initial = valorInicial;
  }


  // Creamos estado con ese valor
  const [value, setValue] = useState<T>(initial);

  // Cada vez que cambie value o key, lo escribimos en localStorage
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  // Función para actualizar valor y sincronizar
  const updateValue = (newValue: T) => {
    setValue(newValue);
  };

  return [value, updateValue];
}


