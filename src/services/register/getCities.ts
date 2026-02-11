import axios from "axios"
import type { City } from "../../TailwindRegister/components/register.type";




export const getCities=async(departamentoId:number): Promise<City[]>=>{
  try{
    const response= await axios<City[]>(`https://api-colombia.com/api/v1/ciudades/departamento7${departamentoId}`,
      {
        headers: {"Content-Type": "application/json"}
      }
    )
    return response.data
  } catch (error) {
    console.error("Error al cargar ciudades:", error);
    return []; 
  }
}