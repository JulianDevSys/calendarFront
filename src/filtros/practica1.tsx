import { useEffect, useState } from "react"
import type { Pedido } from "../sesion1/pedido"
import { pedidosIniciales } from "../sesion1/data"


export const Practica1 = () => {

  const [producto ] = useState<Pedido[]>(pedidosIniciales);
  const [filtro, setfiltro] = useState<string>("");
  const [filtroCategorias, setFiltroCategorias] = useState<string>("");
  const [datosFiltrados, setDatosFiltrados] = useState<Pedido[]>([]);
  const [dateInicio, setDateInicio] = useState<string>("");
  const [dateFin, setDateFin] = useState<string>("");
  


  useEffect(()=>{
    let data= producto
      if(filtro !== ""){
        data = data.filter((p)=> p.nombre_producto.toLowerCase().includes(filtro.toLowerCase()))}


      if(filtroCategorias !== ""){
        data= data.filter((c)=> c.categoria=== filtroCategorias)
      }

      
if (dateInicio !== "" && dateFin !== "") {
  const inicio = new Date(dateInicio); // Convertimos la fecha de inicio
  const fin = new Date(dateFin);       // Convertimos la fecha de fin

  data = data.filter((item) => {
    const fecha = new Date(item.fecha); // Convertimos la fecha del producto
    return fecha >= inicio && fecha <= fin; // Solo dejamos las que están en el rango
  });
}


      setDatosFiltrados(data)
  },[filtro,producto, filtroCategorias,dateInicio, dateFin])

    const categoriasunicas= [...new Set(producto.map((c)=> c.categoria))]

  return(
<div>

    <input placeholder="buscar por nombre" value={filtro} onChange={(e)=> setfiltro(e.target.value)}></input>
    <select onChange={(e)=> setFiltroCategorias(e.target.value)} value={filtroCategorias}>
      <option value="">toadas las categorias</option>
      {categoriasunicas.map((c)=>(
        <option key={c} value={c}>{c}</option>
      ))}
    </select>

      <input type="date" value={dateInicio} onChange={(e)=> setDateInicio(e.target.value)} />
      <input type="date" value={dateFin} onChange={(e)=> setDateFin(e.target.value)} />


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
          {datosFiltrados.length > 0 ? (
          datosFiltrados.map((p) => (
            <tr key={p.id}>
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

</div>
  )
}