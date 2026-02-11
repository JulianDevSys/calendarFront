/* import { useForm } from "react-hook-form"
import type { LoginFormProps, LoginResponse } from "./LoginForm.types"
import { LoginShema } from "./LoginForm.schema"
import { zodResolver } from '@hookform/resolvers/zod';
import { Login } from "../../formulario/service/login";
import { useMutation } from "@tanstack/react-query";


export const useLoginForm=()=>{
  const { register, handleSubmit, formState:{errors}}=useForm<LoginFormProps>({resolver: zodResolver(LoginShema)})

  const { mutate: loginService, isPending, error } = useMutation<LoginResponse, Error, LoginFormProps>({
    mutationFn: Login,
    onSuccess:(data)=>{
      alert("login exitoso")
      console.log(data, "respeusta del servidor")
    },
    onError:()=>{
      alert("error en el login")
    }
})

const onsubmit= (data:LoginFormProps)=>{
  loginService(data)
};

  
  return{register,handleSubmit,errors,onsubmit,isPending,error}
} */