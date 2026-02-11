import { useEffect, useState } from "react"
import type { Pedido } from "../pedido"
import { pedidosIniciales } from "../data"
import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom"

export default function InfoProduct (){
  const [allProducts, setAllProducts]= useState<Pedido[]>(pedidosIniciales)
  const {id}= useParams<{id:string}>()

  const productos = allProducts.find((p)=>p.id === Number(id))
  const navigate= useNavigate()


return (
  <div style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial, sans-serif",
    
  }}>
    <div style={{position:"fixed", left:10, top:0}}>
    <h2 onClick={()=> navigate(-1)} style={{position:"absolute",}}> volver </h2>
    </div>
    <div style={{
      backgroundColor: "#fff",
      padding: "30px",
      borderRadius: "15px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      maxWidth: "400px",
      width: "100%",
      textAlign: "center"
    }}>
      <img
        src={productos?.imagen_producto}
        alt={productos?.nombre_producto}
        style={{
          width: "100%",
          height: "auto",
          borderRadius: "12px",
          marginBottom: "20px"
        }}
      />
      <h2 style={{ color: "#333", marginBottom: "10px" }}>
        {productos?.nombre_producto}
      </h2>
      <p style={{ color: "#777", fontSize: "14px" }}>
        Categoría: {productos?.categoria}
      </p>
      <p style={{ color: "#777", fontSize: "14px" }}>
        Comprado por: {productos?.nombre_comprador}
      </p>
      <p style={{
        marginTop: "15px",
        padding: "8px 12px",
        backgroundColor: "#007bff",
        color: "#fff",
        borderRadius: "8px",
        display: "inline-block",
        fontWeight: "bold"
      }}>
        Estado: {productos?.estado}
      </p>
    </div>
  </div>
)

}