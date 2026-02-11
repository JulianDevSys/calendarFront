import { useEffect, useState } from "react";
import type { ProductoProyecto1 } from "../../interfaces";
import axios from "axios";
import ModalUpdateProduct from "../Modales/ModalUpdateProduct";


export default function VistaProductos() {
  
  const [allProductos, setAllProductos] = useState<ProductoProyecto1[]>([]);
  const [newProduct, setNewProduct]=useState<ProductoProyecto1>({
    id: 0,
    nombre: '',
    descripcion: '',
    imagen: '',
    precio: 0,
    categoria:'',
    destacado: false,
    stock:0,
  })

  const  [selectDatos,setSelectDatos]= useState<ProductoProyecto1 | null>(null)
  const [openModal, setOpenModal]=useState<boolean>(false)
  const [createProduct, setCreateProduct]=useState<boolean>(false)


  const deleteProducto=(id:number)=>{
    const deleteProducto= allProductos.filter((p)=> p.id !== id)
    if(deleteProducto){
      alert("seguro que deseas eliminar el producto?")
    }
    setAllProductos(deleteProducto)
  }


  const handleCreateProduct=(e:unknown)=>{
    const {name, value}= e.target;
    setNewProduct({...newProduct, [name]:value})
  }

  const saveProduct=(producto:ProductoProyecto1)=>{
    const actualizar= allProductos.map((p)=> p.id === producto.id? producto: p)
    setAllProductos(actualizar)
    setOpenModal(false)
  }

  useEffect(()=>{
      axios.get('/src/proyecto1/productosBD/productos.json')
      .then(response => {
        const productos: ProductoProyecto1[] = response.data;
        console.log("Productos fetched:", productos);
        setAllProductos(productos);
      })
      .catch(error => {
        console.error("Error fetching productos:", error);
      });

  }, []);

return (
  <>
  <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    padding: "20px",
/*     backgroundColor: "#f8f9fa" */
  }}>
    <h1 style={{ width: "100%", textAlign: "center", fontSize: "2rem", marginBottom: "20px" }}>
      Productos
    </h1>

    {allProductos?.length > 0 ? (
      allProductos.map((p) => (
        <div
          key={p.id}
          style={{
            width: "250px",
            backgroundColor: "#ffffff",
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "16px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.03)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <img
            src={p.imagen}
            alt={p.nombre}
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "10px",
            }}
          />
          <h2 style={{ fontSize: "1.2rem", margin: "10px 0" }}>{p.nombre}</h2>
          <p style={{ fontSize: "0.9rem", color: "#555", textAlign: "center" }}>
            {p.descripcion}
          </p>
          <p style={{ fontWeight: "bold", margin: "10px 0" }}>
            ${p.precio}
          </p>
          <p style={{ fontSize: "0.85rem", color: "#777" }}>Categoría: {p.categoria}</p>
          <span
            style={{
              marginTop: "10px",
              padding: "5px 10px",
              borderRadius: "20px",
              backgroundColor: p.destacado ? "#28a745" : "#6c757d",
              color: "#fff",
              fontSize: "0.8rem",
              fontWeight: "bold",
            }}
          >
            {p.destacado ? "Destacado" : "No destacado"}
          </span>

          <div style={{marginTop:"10px", display:"flex", gap:"10px"}}>
            <button onClick={()=> deleteProducto(p.id)}>Eliminar Producto</button>
            <button onClick={()=> {
              setOpenModal(!openModal)
              setSelectDatos(p)}}>Actializar Producto</button>
            </div>

          
        </div>
      ))
    ) : (
      <p style={{ width: "100%", textAlign: "center" }}>No hay productos disponibles</p>
    )}
    

  </div>
  <div>
    <button onClick={()=> setCreateProduct(!createProduct)}>
      crear Producto
    </button>
  </div>


  {openModal && (
  <ModalUpdateProduct selectDatos={selectDatos} close={()=> setOpenModal(!openModal)} guardarCambios={saveProduct}/>)
}

{createProduct &&(
    <div style={{backgroundColor:"gray", margin:"auto auto", width:"60%", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", position:"relative", padding:"20px"}}>
    <button style={{position:"absolute", top:0, right:0}} onClick={close}>X</button>
    <h2> crear producto</h2>
    <div style={{display:"flex", gap:"10px"}}>
      <input type="text" placeholder="nombre" name="nombre" value={newProduct?.nombre} onChange={handleCreateProduct} /> 
      <input type="text" placeholder="descripcion" name="descripcion" value={newProduct?.descripcion} onChange={handleCreateProduct}/>
      <input  type="text"placeholder="precio" name="precio" value={newProduct?.precio} onChange={handleCreateProduct}/>
      <input type="text" placeholder="categoria" name="categoria" value={newProduct?.categoria} onChange={handleCreateProduct}/>

      <button onClick={()=> {
        setCreateProduct(!createProduct)
        setAllProductos([...allProductos, newProduct])}}>Guardar Cambios</button>
  
    </div>


  </div>
)}
  </>

);

}