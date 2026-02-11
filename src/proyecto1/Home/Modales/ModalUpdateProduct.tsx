import { useState } from "react"
import type { ProductoProyecto1 } from "../../interfaces"


interface modalProps{
  selectDatos:ProductoProyecto1 | null
  close: void
  guardarCambios:(producto:ProductoProyecto1)=>void
}


export default function ModalUpdateProduct({selectDatos, close, guardarCambios}:modalProps){
  const [editProduct, setEditProduct]=useState<ProductoProyecto1 | null>(selectDatos)
 
  const editarProductos=(e:unknown)=>{
    const {name, value}=e.target
    setEditProduct({...editProduct, [name]:value})
  } 

  return(
  <div style={{backgroundColor:"gray", margin:"auto auto", width:"60%", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", position:"relative", padding:"20px"}}>
    <button style={{position:"absolute", top:0, right:0}} onClick={close}>X</button>
    <h2> Actualizar Datos</h2>
    <div style={{display:"flex", gap:"10px"}}>
      <input type="text" placeholder="nombre" name="nombre" value={editProduct?.nombre} onChange={editarProductos}/> 
      <input type="text" placeholder="descripcion" name="descripcion" value={editProduct?.descripcion} onChange={editarProductos}/>
      <input  type="text"placeholder="precio" name="precio" value={editProduct?.precio} onChange={editarProductos}/>
      <input type="text" placeholder="categoria" name="categoria" value={editProduct?.categoria} onChange={editarProductos}/>

      <button onClick={()=>guardarCambios(editProduct)}>Guardar Cambios</button>
  
    </div>


  </div>
  )
}