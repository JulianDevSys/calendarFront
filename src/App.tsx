
import { BrowserRouter, Routes, Route } from "react-router-dom"
import VistaEstado from "./sesion1/practica1"
import InfoProduct from "./sesion1/InfoProducto/InfoProduct"
import MensajesAdvertencia from "./sesion1/mensajes/Mensajes"
import Productos from "./sesion2/productos/Productos"
import ListaTareas from "./sesion2/listaTareas"
import Ejercicio from "./sesion2/productos/ejercicio"
import { Practica1 } from "./filtros/practica1"
import EjercicioPractica from "./spreedOperation/ejerciciosPractica"
import Home1 from "./proyecto1/Home/home1"
import Emails from "./practicandoEmails/emails"
/* import { LoginPage } from "./tailwindPractica/formularaioReactQuery/pageFormulario" */
import { RegisterForm } from "./TailwindRegister/components/RegisterForm"
import { Dashboard } from "./calendar/components/Dashboard"
/* import Formulariotailwind from "./tailwindPractica/formulario/fomrulario" */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<VistaEstado/>}/>
        <Route path="/productos/:id" element={<InfoProduct/>} />
        <Route path="/mensajes" element={<MensajesAdvertencia/>} />
        <Route path="/listaTareas" element={<ListaTareas/>} />
        <Route path="/product" element={<Productos/>} />
        <Route path="/ejercicio1" element={<Ejercicio/>} />
         <Route path="/practica1" element={<Practica1/>} />
        <Route path="/usuarios" element={<EjercicioPractica/>} />
        <Route path="/home1" element={<Home1/>} />
      {/*   <Route path="/formulario1" element={<LoginPage/>} /> */}
        <Route path="/register" element={<RegisterForm/>} />
   {/*        <Route path="/formulario" element={<Formulariotailwind/>} /> */}
         <Route path="/Emails" element={<Emails/>} />
          <Route path="/dashboard" element={<Dashboard/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
