import { useForm } from "react-hook-form"
import type { RegisterFormProps, RegisterResponse } from "./register.type"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema, } from "./register.schema"
import { useMutation } from "@tanstack/react-query"
import { createUser } from "../../services/register/createUser"
import { useNavigate } from "react-router-dom"


export const UseRegister=()=>{
  const {register, handleSubmit, formState:{errors}}=useForm<RegisterFormProps>({resolver:zodResolver(registerSchema)})
    const navigate= useNavigate()
const { mutate: sendRegister, isPending, error}= useMutation<RegisterResponse, Error, RegisterFormProps>({
  mutationFn: createUser,
  onSuccess:((data)=>{
    alert("registro exitoso")
    console.log(data, "respuesta del servidor")
    navigate("/login")
  }),
  onError:(()=>{
    alert("error en el registro")
  })
})

  const onsubmit=(data:RegisterFormProps)=>{
    sendRegister(data)
  }
  
  return{
    register, handleSubmit, errors , onsubmit, isPending, error 
  }
}