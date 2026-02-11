

import { useEffect, useState } from "react"
import type { ProductoProyecto1 } from "../../interfaces"
import axios from "axios"
import { Swiper, SwiperSlide } from "swiper/react"
import { useMemo } from "react"
import {
  Autoplay,
  EffectCreative,
  Navigation,
  Pagination,
} from "swiper/modules"
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-creative'
import ModalInfoSwiper from "../Modales/ModalInfoSwiper"


export default function BestProductsCreative() {
  const [productsDestacados, setProductsDestacados] = useState<ProductoProyecto1[]>() 
  const [selectDatos, setSelectDatos]= useState<ProductoProyecto1 |null>(null)
  const [openModal, setOpenModal]=useState<boolean>(false)
  const [filterCategpria, setFilterCategoria]=useState<string>("")
  const [filterPrice, setFilterPrice]= useState({
    min:0,
    max: 1000
  })
 

  useEffect(() => {
      axios.get('/src/proyecto1/productosBD/productos.json')
      .then(response => {
        const productosDestacados = response.data
        setProductsDestacados(productosDestacados)
      }).catch(error => {
        console.error("Error al traer productos", error)
      })
  }, [])


const productosFiltrados = useMemo(() => {
  if (!productsDestacados) return []
  return productsDestacados.filter((p) => {
    const destacados= p.destacado=== true
    const categoria= filterCategpria== ""|| p.categoria ===filterCategpria
    const price = p.precio > filterPrice.min && p.precio < filterPrice.max
    return destacados && categoria && price
  })
}, [productsDestacados, filterCategpria, filterPrice])


  return (
    <>
    <div style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto" }}>
      <h2 style={{
        fontSize: "2rem",
        marginBottom: "1.5rem",
        textAlign: "center",
        fontWeight: "bold",

      }}>
        🚀 Productos Destacados Impactantes
      </h2>
<select value={filterCategpria} onChange={(e) => setFilterCategoria(e.target.value)}>
  <option value="">Todas las categorías</option>
  {[...new Set(productosFiltrados.map((p) => p.categoria))].map((categoria) => (
    <option key={categoria} value={categoria}>
      {categoria}
    </option>
  ))}
</select>

<input
  type="number"
  placeholder="Precio mínimo"
  value={filterPrice.min}
  onChange={(e) =>
    setFilterPrice({ ...filterPrice, min: Number(e.target.value) })
  }
/>

<input
  type="number"
  placeholder="Precio máximo"
  value={filterPrice.max}
  onChange={(e) =>
    setFilterPrice({ ...filterPrice, max: Number(e.target.value) })
  }
/>


      <Swiper
        grabCursor={true}
        effect="creative"
        creativeEffect={{
          prev: {
            shadow: true,
            origin: 'left center',
            translate: ['-120%', '-80%', -600],
            rotate: [20, -30, -20],
            scale: 0.6,
            opacity: 0.2,
          },
          next: {
            shadow: true,
            origin: 'right center',
            translate: ['120%', '80%', -600],
            rotate: [-20, 30, 20],
            scale: 0.6,
            opacity: 0.2,
          },
         
        }}
        autoplay={{ delay: 4000 }}
        speed={1200}
        loop={true}
        navigation
        pagination={{ clickable: true }}
        modules={[EffectCreative, Autoplay, Navigation, Pagination]}
        style={{ borderRadius: "25px", overflow: "hidden" }}
      >
        {productosFiltrados?.map((producto, index) => (
          <SwiperSlide key={index} onClick={()=>{
            setSelectDatos(producto)
            setOpenModal(true)}}>
            <div style={{
              height: "480px",
              background: "linear-gradient(to bottom, #111, #222)",
              borderRadius: "20px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "1rem",
              color: "#fff",
              transform: "scale(1)",
              transition: "all 0.4s ease"
            }}>
              <img
                src={producto.imagen}
                alt={producto.nombre}
                style={{
                  width: "100%",
                  height: "280px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
                }}
              />
              <div style={{ marginTop: "1rem", textAlign: "center" }}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#fff" }}>
                  {producto.nombre}
                </h3>
                <p style={{ fontSize: "1rem", color: "#bbb", marginTop: "0.5rem" }}>
                  {producto.descripcion?.slice(0, 60) || "Producto de alto impacto"}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    {openModal && selectDatos && (
  <ModalInfoSwiper
    selectDatos={selectDatos}
    close={() => setOpenModal(false)}
  />
)}

    </>
  )
}
