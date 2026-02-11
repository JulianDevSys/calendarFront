import axios from "axios"
import type { Department } from "../../TailwindRegister/components/register.type"


export const  getDepartment=async(): Promise<Department[]>=>{
  const response= await axios.get<Department[]>("https://api-colombia.com/api/v1/departamentos",
    {
      headers: {"Content-Type": "application/json"}
    }
  )
   return response.data
}