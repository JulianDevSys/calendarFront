import { useEffect, useState } from "react"
import { mensajesIniciales } from "../../mensajes"

export interface Mensaje {
  id: number
  titulo: string
  contenido: string
  leido: boolean
  fecha: string
  tipo: "informativo" | "advertencia" | "error" | "exito"
  remitente: string
}

export default function MensajesAdvertencia() {
  const [allMensajes, setAllMensajes] = useState<Mensaje[]>(mensajesIniciales)
  const [mensajesFiltrados, setMensajesFiltrados] = useState<Mensaje[]>([])
  const [filtroM, setFiltroM] = useState<string>("no_leidos")
  const [seleccionados, setSeleccionados]= useState<number[]>([])

  useEffect(() => {

    if(filtroM== "leido"){
      setMensajesFiltrados(allMensajes.filter((leido)=> leido.leido))
    }

      if(filtroM== "no_leidos"){
      setMensajesFiltrados(allMensajes.filter((leido)=> !leido.leido))
    }

  }, [filtroM, allMensajes])


  const marcarComoLeido= (id:number)=>{
    const actualizados= allMensajes.map((m)=> m.id === id ? {... m, leido:true}: m)
    setAllMensajes(actualizados)
  }

  const marcarComoNoLeido=(id:number)=>{
    const actualizados = allMensajes.map((m)=> m.id === id ? {... m, leido: false}: m)
    setAllMensajes(actualizados)
  }

  const eliminarMensaje = (id:number)=>{
    const eliminar= allMensajes.filter((e)=>e.id !== id )
    setAllMensajes(eliminar)
  }

const toggleSeleccion = (id: number) => {
  setSeleccionados((prevSeleccionados) =>
    prevSeleccionados.includes(id)
      ? prevSeleccionados.filter((i) => i !== id)
      : [...prevSeleccionados, id]
  )
}





  return (
    <div style={{ display: "flex", flexDirection: "column", padding: "20px", gap: "20px",  overflowY:"auto"}}>

      <div style={{display:"flex", justifyContent:"center"}}> <h1>Mensajes</h1></div>

      <div style={{padding:"10px", display:"flex", gap:"20px"}}>
        <button onClick={()=> setFiltroM("no_leidos")}>
          nuevos
        </button>

        <button onClick={()=> setFiltroM("leido")}>
          leidos
        </button>
      </div>

      {seleccionados.length > 0 && (
  <button
    onClick={() => {
      setAllMensajes(allMensajes.filter((m) => !seleccionados.includes(m.id)))
      setSeleccionados([])
    }}
    style={{
      padding: "10px 20px",
      backgroundColor: "#e74c3c",
      color: "white",
      fontWeight: "bold",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer"
    }}
  >
    🗑️ Eliminar seleccionados ({seleccionados.length})
  </button>
)}

      <div style={{ display: "flex", flexDirection: "column", gap: "15px", }}>
        {mensajesFiltrados.map((m) => (
          <div
            key={m.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#f4f4f4",
              padding: "15px",
              borderRadius: "12px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              gap: "10px"
            }}
          >
              <input
              type="checkbox"
              checked={seleccionados.includes(m.id)}
              onChange={() => toggleSeleccion(m.id)}
              style={{
                width: "18px",
                height: "18px",
                marginRight: "10px",
                cursor: "pointer"
              }}
            />

            <div style={{ flex: 1 }}>
              <h3 style={{ margin: "0 0 5px", color: "#333" }}>{m.titulo}</h3>
              <p style={{ margin: "0", color: "#555" }}>{m.contenido}</p>
              <small style={{ color: "#888" }}>
                📅 {m.fecha} | ✉️ {m.remitente}
              </small>
            </div>

          {!m.leido ? (
            <button onClick={()=> marcarComoLeido(m.id)}
              style={{
                padding: "8px 16px",
                backgroundColor: "#2ecc71",
                border: "none",
                borderRadius: "8px",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Marcar como leído
            </button> ):(
            <button onClick={()=> marcarComoNoLeido(m.id)}
              style={{
                padding: "8px 16px",
                backgroundColor: "#2ecc71",
                border: "none",
                borderRadius: "8px",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Marcar como No leído
            </button> 
            )}
            <button onClick={() => eliminarMensaje(m.id)}>🗑️ Eliminar</button>

            

          </div>

          
            
        ))}

        
      </div>

    
    </div>
  )
}
