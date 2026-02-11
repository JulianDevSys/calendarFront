export type Producto = {
  id: number;
  name: string;
  descripcion: string;
  precio: number;
  descuento?: number;
  imagen: string;
  categoria: string;
  subcategoria: string;
  variantes: string[];
  rating: number;
  stock:number;
};
console.log("Index de interfaces cargado");
export interface ProductoProyecto1{
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  imagen: string;
  destacado: boolean;
  stock:number;
}

export interface CartItem extends Producto {
  quantity: number;
}


export interface Favorite{
  id:number;
  imagen:string;
  nombre:string;
}

