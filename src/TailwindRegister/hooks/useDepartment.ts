

import { useState } from "react"
import { getDepartment } from "../../services/register/getDepartment"
import type { Department } from "../components/register.type"



export const useDepartment=()=>{
  const [departments, setDepartments]=useState<Department[]>([])
  const [loading, setloading]=useState(false)
  const [error, setError]=useState("")

  const fetchDepartments= async()=>{
    setloading(true)
    try{
      const response= await getDepartment()
      setDepartments(response)
      setloading(false)
    }catch{
      setError("error al cargar los departamentos")
    }
}

  return{departments, loading, error, fetchDepartments}
}




/* export const useDepartment=()=>{
  return useQuery({
    queryKey:["departments"], //nombre unico para guardar en el cache
    queryFn: getDepartment, //funcion que hace la peticion
    //refetchInterval: 5000, //cada cuanto tiempo se vuelve a ejecutar la peticion Ideal para datos en tiempo real (chat, notificaciones).
    //staleTime: 1000 * 60 * 10, // 10 minutos tiempo en el cache
   // cacheTime: 0 //El dato se elimina del caché inmediatamente después de desmontar el componente.
  //enabled: !!userId // o appid cuando depende de algo no se hace la peticion hasta que tenga ese valor
  })

} */