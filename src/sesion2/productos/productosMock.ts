

// productosMock.ts

import type { Producto } from "./Productos";

export const productosArreglo: Producto[] = [
  {
    id: 1,
    name: 'Camisa',
    descripcion: 'Camisa de algodón de alta calidad, ideal para clima cálido.',
    precio: 45000,
    descuento: 10,
    imagen: 'https://media.falabella.com/falabellaCO/126082837_01/w=800,h=800,fit=pad',
    categoria: 'Ropa',
    subcategoria: 'Camisas',
    variantes: ['Rojo', 'Azul', 'Negro'],
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Pantalón',
    descripcion: 'Pantalón cómodo para uso diario o casual.',
    precio: 60000,
    imagen: 'https://dyaboo.com/cdn/shop/files/Pantal_n_Satinado_para_mujer_dyaboo_1890032_beige01_1024x1024.jpg?v=1746726923',
    categoria: 'Ropa',
    subcategoria: 'Pantalones',
    variantes: ['Azul Oscuro', 'Gris'],
    rating: 4.0,
  },
  {
    id: 3,
    name: 'Zapatos',
    descripcion: 'Zapatos de cuero genuino para ocasiones formales.',
    precio: 85000,
    descuento: 20,
    imagen: 'https://media.falabella.com/falabellaCO/135647109_061/w=800,h=800,fit=pad',
    categoria: 'Calzado',
    subcategoria: 'Zapatos de vestir',
    variantes: ['Negro', 'Café'],
    rating: 4.8,
  },
    {
    id: 4,
    name: 'Zapatos',
    descripcion: 'Zapatos de cuero genuino para ocasiones formales.',
    precio: 85000,
    descuento: 20,
    imagen: 'https://media.falabella.com/falabellaCO/135647109_061/w=800,h=800,fit=pad',
    categoria: 'Calzado',
    subcategoria: 'Zapatos de vestir',
    variantes: ['Negro', 'Café'],
    rating: 4.8,
  },

    {
    id: 5,
    name: 'Zapatos',
    descripcion: 'Zapatos de cuero genuino para ocasiones formales.',
    precio: 85000,
    descuento: 20,
    imagen: 'https://media.falabella.com/falabellaCO/135647109_061/w=800,h=800,fit=pad',
    categoria: 'Calzado',
    subcategoria: 'Zapatos de vestir',
    variantes: ['Negro', 'Café'],
    rating: 4.8,
  },
];

