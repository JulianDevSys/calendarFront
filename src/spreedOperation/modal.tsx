import { useState } from "react";
import type { Usuario } from "./usuarios"

type props={
  datosSeleccionados: Usuario | null;
  close: () => void;
  guardarCambios?: (usuario: Usuario) => void;
}

export default function ModalActulizarDatos({datosSeleccionados, close ,guardarCambios}:props) {

  const [usarioEditado, setUsuarioEditado] = useState<Usuario | null>(datosSeleccionados)

  const actualizardatos=(e)=>{
    const {name, value}=e.target

    if(["calle", "ciudad", "codigo_postal", "pais"].includes(name)) {
         setUsuarioEditado({...usarioEditado,  direccion:{...usarioEditado?.direccion, [name]: value}})
    }else{
      setUsuarioEditado({...usarioEditado, [name]: value})
    }

  }
   




  return(
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "20px", backgroundColor: "#f0f0f0", borderRadius: "8px" }}>
      <h2>Modal para Actualizar Datos</h2>
      <input placeholder="nombre" name="nombre" value={usarioEditado?.nombre}  onChange={actualizardatos}></input>
      <input placeholder="apellido" name="apellido" value={usarioEditado?.apellido}  onChange={actualizardatos} ></input>
      <input placeholder="telefono" name="telefono" value={usarioEditado?.telefono}  onChange={actualizardatos}></input>
      <input placeholder="calle" name="calle"  value={usarioEditado?.direccion.calle}  onChange={actualizardatos}></input>
      <input placeholder="ciudad" name="ciudad" value={usarioEditado?.direccion.ciudad}  onChange={actualizardatos}></input>
      <input placeholder="codigo postal" name="codigo_postal"  value={usarioEditado?.direccion.codigo_postal}  onChange={actualizardatos}></input>  
      <input placeholder="pais"  name="pais" value={usarioEditado?.direccion.pais}  onChange={actualizardatos}></input>
      <input placeholder="apodo" name="apodo" value={usarioEditado?.apodo}  onChange={actualizardatos}></input>
      <input placeholder="imagen" name="imagen" value={usarioEditado?.imagen}  onChange={actualizardatos}></input>
      <input placeholder="email"  name="email" value={usarioEditado?.email}  onChange={actualizardatos}></input>

      <button
  onClick={() => {
    if (usarioEditado) {
      guardarCambios(usarioEditado); 
      close();
    }
  }}
>
  Guardar Cambios
</button>
      <button onClick={close}>Cerrar</button>
    </div>
  )
}