/*  Es una lista cerrada de opciones válidas. Así evitas strings mal escritos y le das más estructura a tu código. */
export enum EstadoPedido{
  Pendiente = "Pendiente",
  Entregado = "Entregado",
  Enviado = "Enviado",
}

export interface Pedido{
  id:number;
  nombre_producto :string;
  imagen_producto:string;
  categoria: string;
  fecha: string
  nombre_comprador: string;
  id_comprador: number;
  estado: string;  // asi usamos esas tres opciones y no otras
  marca:string;
  variantes: { color: string; talla: string }[];
}

