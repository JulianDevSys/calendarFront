import { useState } from "react";

const tareasIniciales = [
  { id: 1, descripcion: "Estudiar React", completada: false },
  { id: 2, descripcion: "Hacer ejercicio", completada: false },
  { id: 3, descripcion: "Leer un libro", completada: false }
]


export interface Tareas {
  id:number;
  descripcion: string;
  completada: boolean;
}



export default function ListaTareas(){

  const [allTareas, setAllTareas]= useState<Tareas[]>(tareasIniciales)
  const [tareasSeleccionadas, setTareasSeleccionadas]=useState<number[]>([])


  const eliminarTareas =(id:number)=>{
    setTareasSeleccionadas((tarea)=> tarea.includes(id)
    ? tarea.filter((t)=> t !== id)
    : [... tarea, id] // llamamos las ids de las tareas que teniamos ya, y le agregamos la nueva id 
  )
  }

  return(
    <>
    <div>
      {tareasSeleccionadas.length > 0 &&(

        <button onClick={()=> setAllTareas(allTareas.filter((value)=> !tareasSeleccionadas.includes(value.id))) }>
          Eliminar Tareas
        </button>
      )

      
      }
      <div style={{backgroundColor:"purple", display:"flex", flexDirection:"column", gap:"10px", padding:"20px"}}>
          {allTareas.map((t)=>(
            <div key={t.id} style={{display:"flex",}}>
                {t.descripcion}
                {t.completada}

          <input 
          type="checkbox"
          checked= {tareasSeleccionadas.includes(t.id)}
          onChange={()=> eliminarTareas(t.id)}
          >
          </input>
              </div>

              
          ))}

      </div>
    </div>
    </>
  )
}

