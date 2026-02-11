import { useState } from "react"
import type { City } from "../components/register.type"
import { getCities } from "../../services/register/getCities"


export const UseCities=()=>{
  const [cities,setCities]=useState<City[]>([])
  const [loading,setLoading]=useState<boolean>(false)
  const [error,setError]=useState<string | null>(null)

  const fetchCities= async(departamentoId:number)=>{
    setLoading(true)
    try{
      const response =  await getCities(departamentoId)
      setCities(response)
      setError(null); 
    }catch(error){
      console.error("Error fetching cities", error)
      setError("Error fetching cities"  )
    }finally{
      setLoading(false)
  }
  
  } 
  return {cities,loading,error,fetchCities}
}