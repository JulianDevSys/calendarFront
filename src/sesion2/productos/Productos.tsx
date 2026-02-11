import { useEffect, useState } from "react";
import { productosArreglo } from "./productosMock";
import ModalProducts from "./Modal";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/effect-coverflow';
import type { Producto } from "../../proyecto1/interfaces/index";

import "./productos.css";




export default function Productos() {
  const [allProducts] = useState<Producto[]>(productosArreglo);
  const [productsModal, setProductsModal] = useState<Producto | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [datosFiltrados, setDatosFiltrados] = useState<Producto[]>(allProducts);
  const [priceRange, setPriceRange] = useState<{min:number; max:number}>({
    min: 0,
    max: 0
  }); // Rango de precios inicial

  const [range, setRange] = useState<{min:number; max:number}>({ min: 0,
    max: 0
  }); 


/* 
navigation: Flechas de siguiente/anterior.

pagination: Puntos navegables.

autoplay: Avance automático.

loop: Repite continuamente. */

useEffect(() => {
  const productos = allProducts.map((p) => p.precio);
  const minPrice = Math.min(...productos);
  const maxPrice = Math.max(...productos);

  
  setPriceRange({ min:minPrice, max: maxPrice});

  setRange({ min:minPrice, max: maxPrice})
}, [allProducts]);


useEffect(()=>{
  let productos= allProducts
  
  productos = productos.filter((p) => p.precio >= range.min && p.precio <= range.max);

  setDatosFiltrados(productos);
},[ allProducts,range])


  return (
    <div className="productos-container">
      <h1>Listado de Productos</h1>
<div className="filtros-precio">
  <label>Precio mínimo: ${range.min}</label>
  <input
    type="range"
    min={priceRange.min}
    max={priceRange.max}
    value={range.min}
    onChange={(e) =>
      setRange((prev) => ({ ...prev, min: Number(e.target.value) }))
    }
  />

</div>


      
 <Swiper
  modules={[Autoplay, Navigation, Pagination, ]}
  effect="fade" // Transición suave entre slides
   slidesPerView={1}
  breakpoints={{
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}  // Muestra solo la cantidad real si es menor a 3 y segun el tamaño del telefono
  spaceBetween={100} // Espacio entre slides (en px)
/*   centeredSlides  */ // Solo centra si hay más de 1
  grabCursor  // Cambia el cursor a "manita" para mejor UX
  autoplay={{ delay: 1500 }}// Tiempo entre cada slide (ms)
  speed={1500}// Velocidad de transición (ms)
  loop={true}// Solo activa loop si hay más de un slide infinitamente
  navigation // Activa las flechas de navegación
  pagination={{ clickable: true }} // Activa y hace clickeables los dots de abajo
>
  {datosFiltrados.map((p) => (
    <SwiperSlide key={p.id}>
      <div className="card">
        <img src={p.imagen} alt={p.name} />
        <h2>{p.name}</h2>
        <p>${p.precio}</p>
        <button
          onClick={() => {
            setProductsModal(p);
            setOpenModal(true);
          }}
        >
          Ver más
        </button>
      </div>
    </SwiperSlide>
  ))}
</Swiper>

      {openModal && productsModal && (
        <ModalProducts
          Infoproducto={productsModal}
          cerrar={() => setOpenModal(false)}
        />
      )}
    </div>
  );
}
