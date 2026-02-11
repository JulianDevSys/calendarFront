/* 
import { useNavigate } from "react-router-dom"
import { useLoginForm } from "./useLoginForm"



export const LoginForm =()=>{
  const {register,handleSubmit,errors,onsubmit,isPending,error}=useLoginForm()
  const navigate= useNavigate()

  const handleRegisterClick = () => {
    navigate('/register'); 
  }

  return(
    <form onSubmit={handleSubmit(onsubmit)} noValidate className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
         <input type="email" {...register("email") } id="email" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"/>
         {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>
      
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</label>
        <input  type= "password"  {...register("password")} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"/>
        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">Error en el login</p>}
      <button type="submit" className="mt-6 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          {isPending ? "Ingresando..." : "Ingresar"}
      </button>
      <div className="flex justify-end mt-4 text-sm text-gray-600">
       <p onClick={handleRegisterClick}>registrarse</p>
       </div>
      </form>

  )
} */