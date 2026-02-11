import axios from "axios"
import type { TypeDocument } from "../../TailwindRegister/components/register.type"



export const getTypeDocument=async(): Promise<TypeDocument[]>=>{
   try{
      const response= await axios.get<TypeDocument[]>("https://api-colombia.com/api/v1/tipos-documentos",
        {
          headers: {"Content-Type": "application/json"}
        }
      )
      return response.data
   }catch(error){
    console.error("error fetching type documents", error)
     return [];
   }
  
}


