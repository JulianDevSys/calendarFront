import { useEffect, useState } from "react"
import type { Pedido } from "./pedido";
import { EstadoPedido } from "./pedido";
import { pedidosIniciales } from "./data";
import { useNavigate } from "react-router-dom";

/* tablas 

<table>: tabla principal.

<thead>: parte superior con encabezados.

<tbody>: lista de filas con los datos (map).

<tr>: table row (fila).

<th>: table header (encabezado).

<td>: table data (dato dentro de una fila).

key={p.id}: clave única obligatoria en React para cada fila.

*/

/* flatmap aplana y deja todo en un arrelglo */

export default function VistaEstado() {
  const [estadoFiltro, setEstadoFiltro] = useState<EstadoPedido | "">("");
  const [producto]= useState<Pedido[]>(pedidosIniciales) // interface que va a llegar
  const [pedidosFiltrados, setPedidoFiltrados]= useState<Pedido[]>([])
  const [filtroCategorias, setFiltroCategorias]= useState<string>("")
  const [searchFilter, setSearchFilter]= useState<string>("")
  const [marcas,setMarcas]= useState<string>("")
  const [filtroTallas, setFiltroTallas]= useState<string>("")
  const [filtroColor, setFiltroColor]= useState<string>("")
 const [paginaActual, setPaginaActual] = useState<number>(1);// la pagina actual
 const datosPorPagina = 4; 

  const navigate= useNavigate()

/* new set quit los repeitdo pero los convierte en objeto  [...new set()]--> loconvierte de nuevo en arreglo */
  useEffect(()=>{
    let datosFiltrados= producto

     if(searchFilter !== ""){
      const dato= searchFilter.toLowerCase();
      datosFiltrados= datosFiltrados.filter((products)=> products.nombre_comprador.toLowerCase().includes(dato) || products.nombre_producto.toLowerCase().includes(dato))
    }
    if(estadoFiltro !== ""){
      datosFiltrados= datosFiltrados.filter((e)=>e.estado === estadoFiltro)
    }
    if(filtroCategorias !== ""){
      datosFiltrados= datosFiltrados.filter((c)=> c.categoria === filtroCategorias)
    }

    if(marcas !== ""){
      datosFiltrados= datosFiltrados.filter((m)=> m.marca=== marcas)
    }
    
    if(filtroTallas !== ""){
      datosFiltrados= datosFiltrados.filter((producto)=> producto.variantes.some((t)=> t.talla== filtroTallas))
    }

    if(filtroColor !== ""){
      datosFiltrados= datosFiltrados.filter((p)=> p.variantes.some((c)=>c.color== filtroColor))
    }

    if(filtroColor !== ""){
      datosFiltrados= datosFiltrados.filter((p)=> p.variantes.some((c)=> c.color== filtroColor))
    }

    setPedidoFiltrados(datosFiltrados)

  },[producto, estadoFiltro, filtroCategorias,searchFilter,marcas,filtroTallas, filtroColor])
  

   const pagination =()=>{
  const startPage= (paginaActual -1)* datosPorPagina
  const endPage= startPage + datosPorPagina 
  return pedidosFiltrados.slice(startPage, endPage)
 }
   const totalPage= Math.ceil(pedidosFiltrados.length/datosPorPagina)

  const reiniciarFiltros=()=>{
    setEstadoFiltro("")
    setFiltroCategorias("")
    setFiltroColor("")
    setFiltroTallas("")
    setMarcas("")
    
  }

  const handlerClick  =(id:number)=>{
    navigate(`/productos/${id}`)
  }

return (
    <div style={{display:"flex", justifyContent:"center", flexDirection:"column", alignItems:"center"}}>
      <h2>Pedidos</h2>
      <button onClick={ reiniciarFiltros}>reiniciar filtros</button>

      <input  value={searchFilter} onChange={(e)=> setSearchFilter(e.target.value)} placeholder=" Buscador"></input>

<div style={{display:"flex", gap:"15px", padding:"10px"}}> 
  <select value={filtroCategorias} onChange={(e)=> setFiltroCategorias(e.target.value)}>
    <option value="">Todas las categorias</option>
      {[...new Set(producto.map((p)=> p.categoria))].map((c)=>(
        <option key={c} value={c}>{c}</option>
      ))}

  </select>

  <select value={marcas} onChange={(e)=> setMarcas(e.target.value)}>
      <option value=""> todas las marcas</option>
      {[... new Set(producto.map((product)=> product.marca))].map((m)=>(
        <option key={m} value={m}>{m}</option>
      ))}

  </select>

    <select value={filtroTallas} onChange={(e)=> setFiltroTallas(e.target.value)}>
        <option value="">tallas</option>
        {[...new Set(producto.flatMap((p)=> p.variantes.map((tallas)=>(tallas.talla))))].map((t)=>(
          <option key={t} value={t}>{t}</option>
        ))}
    </select>


    <select value={filtroColor} onChange={(e)=> setFiltroColor(e.target.value)}>
        <option value="">colores</option>
        {[...new Set( producto.flatMap((p)=>p.variantes.map((color)=> color.color)))].map((c)=>(
          <option value={c} key={c}>{c}</option>
        ))}
    </select>

  </div>
<div style={{ display: "flex", gap: "25px", padding: "15px" }}>
  <button onClick={() => setEstadoFiltro("")}>Todos</button>
  <button onClick={() => setEstadoFiltro(EstadoPedido.Enviado)}>Enviados</button>
  <button onClick={() => setEstadoFiltro(EstadoPedido.Pendiente)}>Pendientes</button>
  <button onClick={() => setEstadoFiltro(EstadoPedido.Entregado)}>Entregados</button>
</div>
      <table border={1} cellPadding={8} cellSpacing={0} style={{ width: "90%", textAlign: "left", }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>ID</th>
            <th>Imagen</th>
            <th>Producto</th>
            <th>Fecha</th>
            <th>Comprador</th>
            <th>Categoría</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {pagination().length > 0 ? (
          pagination().map((p) => (
            <tr key={p.id} onClick={()=>handlerClick(p.id)}>
              <td>{p.id}</td>
              <td style={{display:"flex", justifyContent:"center",}}><img src={p.imagen_producto} alt={p.nombre_producto} width="50" style={{ borderRadius:"50%"}} /></td>
              <td>{p.nombre_producto}</td>
              <td>{p.fecha}</td>
              <td>{p.nombre_comprador}</td>
              <td>{p.categoria}</td>
              <td>{p.estado}</td>
            </tr>


          ))): <tr>
                    <td colSpan={7} style={{ textAlign: "center", padding: "15px" }}>
        No hay ninguna coincidencia
      </td>
            </tr>} 
        </tbody>
      </table>
      <div style={{ display: "flex", justifyContent: "center", width: "90%", marginTop: "20px" , gap: "10px"}}>
        <button disabled= {paginaActual== 1} onClick={()=> setPaginaActual( paginaActual -1)} > atras</button>
        <button  disabled={paginaActual== totalPage} onClick={()=>  setPaginaActual(paginaActual +1)}> siguiente</button></div>

        <div>
          <p>Numero de paginas: {totalPage} </p>
          <p>se encuentra en la pagina: {paginaActual}</p>
        </div>
    </div>


  )
}