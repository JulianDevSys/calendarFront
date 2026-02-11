import axios from "axios";
import type { RegisterFormProps, RegisterResponse } from "../../TailwindRegister/components/register.type";

export const  createUser=async(data:RegisterFormProps): Promise<RegisterResponse>=>{
   const response= await axios.post("",data,
    {
      headers:{"Content-Type":"application/json"}
    }
   )
   return response.data
}