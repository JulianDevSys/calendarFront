import type { Pedido } from "./pedido";

export const pedidosIniciales: Pedido[] = [
  {
    id: 1,
    nombre_producto: "Laptop",
    imagen_producto: "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP4-1260x795?fmt=png-alpha",
    categoria: "Tecnología",
    fecha: "2025-07-20",
    nombre_comprador: "Julian Castro",
    id_comprador: 101,
    estado: "Pendiente",
    marca: "Microsoft",
    variantes: [
      { color: "Plata", talla: "Única" }
    ]
  },
  {
    id: 2,
    nombre_producto: "Mouse Inalámbrico",
    imagen_producto: "https://panamericana.vtexassets.com/arquivos/ids/437598/mouse-hp-bluetooth-negro-195908483182.jpg?v=637869384092700000",
    categoria: "Tecnología",
    fecha: "2025-07-18",
    nombre_comprador: "Laura Gómez",
    id_comprador: 102,
    estado: "Enviado",
    marca: "HP",
    variantes: [
      { color: "Negro", talla: "Única" }
    ]
  },
  {
    id: 3,
    nombre_producto: "Zapato Nike",
    imagen_producto: "https://static.nike.com/a/images/t_PDP_936_v1/f_auto,q_auto:eco/8bf8448b-1595-4ad8-b872-3aaa5cc489f0/NIKE+AIR+MAX+SC.png",
    categoria: "Ropa",
    fecha: "2025-07-18",
    nombre_comprador: "Laura Agudelo",
    id_comprador: 103,
    estado: "Entregado",
    marca: "Nike",
    variantes: [
      { color: "Blanco", talla: "40" },
      { color: "Negro", talla: "42" }
    ]
  },
  {
    id: 4,
    nombre_producto: "Falda",
    imagen_producto: "https://cdn.baguer.co/uploads/2023/11/falda-para-mujer-rita-derek-blanco-827414BL.jpg_SbCtOrWsFsxEjVLTxmVioihIuFsjaKDHsnlEmPJdx32wPQqdCt.jpg",
    categoria: "Ropa",
    fecha: "2025-07-18",
    nombre_comprador: "Valentina",
    id_comprador: 104,
    estado: "Enviado",
    marca: "Derek",
    variantes: [
      { color: "Blanco", talla: "S" },
      { color: "Negro", talla: "M" }
    ]
  },
  {
    id: 5,
    nombre_producto: "Camiseta Oversize",
    imagen_producto: "https://marcacedro.com/cdn/shop/files/Camisaeta_basica_oversize_de_la_marca_Cedro_color_marfil_1_ideal_para_climas_c_lidos_hecha_con_fibra_100__algodon.webp?v=1733099506",
    categoria: "Ropa",
    fecha: "2025-07-19",
    nombre_comprador: "Camilo Ríos",
    id_comprador: 105,
    estado: "Pendiente",
    marca: "UrbanCloth",
    variantes: [
      { color: "Beige", talla: "L" },
      { color: "Negro", talla: "XL" }
    ]
  },
  {
    id: 6,
    nombre_producto: "Chaqueta de Jean",
    imagen_producto: "https://media.falabella.com/falabellaCO/117769668_01/w=1500,h=1500,fit=pad",
    categoria: "Ropa",
    fecha: "2025-07-17",
    nombre_comprador: "Andrea Torres",
    id_comprador: 106,
    estado: "Entregado",
    marca: "Levis",
    variantes: [
      { color: "Azul", talla: "M" },
      { color: "Gris", talla: "L" }
    ]
  }
];



