import { useEffect, useState } from "react";
import { usuarios, type Usuario } from "./usuarios";
import ModalActulizarDatos from "./modal";



export default function EjercicioPractica() {

  const [allUsusuarios, setAllUsuarios]= useState<Usuario[]>(usuarios)
  const [newUsuario, setNewUsuario]= useState<Usuario>({
    
    id: "",
 nombre: "",
  apellido: "",
  telefono: "",
  direccion: {
    calle: "",
    ciudad: "",
    codigo_postal: "",
    pais: "",
  },
  apodo: "",
  imagen: "",
  email: "",
  fecha_nacimiento: "",
  activo: true,
});
  const [datosSeleccionados, setDatosSeleccionados] = useState<Usuario | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [createUsuario, setCreateUsuario] = useState<boolean>(false);
  const [filtro, setFiltro] = useState<string>("");
  const [datosFiltrados, setDatosFiltrados] = useState<Usuario[]>([]);



  const eliminarUsuario = (id: string) => {
    const eliminarUusuarios= allUsusuarios.filter((user)=> user.id !== id)
    setAllUsuarios(eliminarUusuarios)
  }


  const agregarUsuario = (e) => {
    const { name, value } = e.target;
  setNewUsuario({...newUsuario, [name]: value}); 
  }


    const guardarCambios = (usuario:Usuario) => {
    const nuevoUsuario =  allUsusuarios.map((newuser)=> newuser.id === usuario.id ? usuario : newuser);
    setAllUsuarios(nuevoUsuario);
    setOpenModal(false);
  }

  useEffect(()=>{
    let usuariosFiltrados = [...allUsusuarios];

    if(filtro === "nombre"){
      usuariosFiltrados= usuariosFiltrados.sort((a, b) => {
       return a.nombre.toLowerCase().localeCompare(b.nombre.toLowerCase());
  
      })}
    setDatosFiltrados(usuariosFiltrados)
  },[filtro, allUsusuarios])

  return(
    <>
    
    <div>


      <div>
        <button onClick={() => setFiltro("nombre")}>Ordenar por Nombre</button>
        {datosFiltrados.map((u)=>(

          <div key={u.id} style={{border: "1px solid black", margin: "10px", padding: "10px"}}>
            <h3>{u.nombre} {u.apellido}</h3>
            <p>Teléfono: {u.telefono}</p>
            <p>Dirección: {u.direccion.calle}, {u.direccion.ciudad}, {u.direccion.codigo_postal}, {u.direccion.pais}</p>
            <p>Apodo: {u.apodo}</p>
            <button onClick={()=>eliminarUsuario(u.id)}>Eliminar</button>
            <button onClick={()=>{
            setDatosSeleccionados(u)
            setOpenModal(true)
            }}> Actalizar Datos
            </button>
            </div>
            
        ))}
      
        <button onClick={()=> setCreateUsuario(!createUsuario)}>
          Agregar Usuario
        </button>
      </div>
      

    </div>
      {openModal && (
    <ModalActulizarDatos 
    datosSeleccionados={datosSeleccionados}
    guardarCambios={guardarCambios}
    close={()=>setOpenModal(!openModal)}  />)
      }
    


    {createUsuario && (
      <div>
        <h2>Crear Usuario</h2>
        <input
          type="text"
          name="nombre"
          value={newUsuario.nombre}
          placeholder="Nombre"  
          onChange={ agregarUsuario}/>
          <input
          type="text"
          name="apellido"
          value={newUsuario.apellido}
          placeholder="apellido" 

          onChange={  agregarUsuario} />
          <input
          type="text"
          name="telefono"
          value={newUsuario.telefono}
          placeholder="telefono" 
          onChange={ agregarUsuario}/>


          <button onClick={()=> {setAllUsuarios([...allUsusuarios, newUsuario])
                                 setCreateUsuario(!createUsuario)  
          }}>Guardar Usuario</button>
          </div>

          
        )}


    </>
  ) 
}
