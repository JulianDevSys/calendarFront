import { useState } from "react";



export default function Formulario(){

  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    contraseña: "",
    confirmarContraseña: "",
  });


  const validarFormulario = () => {
    const { nombre, email, contraseña, confirmarContraseña } = formData;
    if(nombre || email || contraseña || confirmarContraseña === "") {
      alert("Todos los campos son obligatorios");
    if(nombre.trim() === "") {
      alert("El nombre es obligatorio");
      return false;
    }
    if(email.trim() === "") {
      alert("El email es obligatorio");
      return false;
    }
  
    }}

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
    }



  return(
    <div>
      <h1>Formulario</h1>
      <form>
        <label htmlFor="nombre">Nombre:</label>
        <input type="text" id="nombre" name="nombre"  placeholder="nombre" required onChange={handleChange } />
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" placeholder="email" required onChange={handleChange} />
        <label htmlFor="contraseña">Contraseña:</label> 
        <input type="password" id="contraseña" name="contraseña" placeholder="contraseña" required onChange={handleChange} />
        <label htmlFor="confirmarContraseña">Confirmar Contraseña:</label>
        <input type="password" id="confirmarContraseña" name="confirmarContraseña" placeholder="confirmar contraseña" required onChange={handleChange} />
        <button type="submit" onClick={validarFormulario}>Enviar</button>

        </form>
        </div>

      )

         }