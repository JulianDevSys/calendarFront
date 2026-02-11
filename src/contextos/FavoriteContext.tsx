import { createContext, useContext, type ReactNode } from "react";
import type { Favorite, ProductoProyecto1 } from "../proyecto1/interfaces";
import { useLocalStorage } from "../proyecto1/hook/useLocalStorage";



interface favoriteContextType{
  favorite: Favorite[];
  addFavorite: (producto:ProductoProyecto1)=>void;
  removeFavorite:(id:number)=>void;
  clearFavorite:()=>void;
}


const favoriteContext= createContext<favoriteContextType | null>(null)


export const FavoriteProvider=({children}: {children:ReactNode})=>{

  const [favorites, setFavorites]=useLocalStorage<Favorite[]>("favorites",[])

  //funciones

    const removeFavorite=(id:number)=>{
    const updateFavorite= favorites.filter((f)=> f.id !== id)
    setFavorites(updateFavorite)
  }


  const addFavorite=(producto:ProductoProyecto1)=>{
    
    const isFavorite= favorites.find((f)=> f.id ==producto.id)
    if(!isFavorite){
      const newFavorite= [...favorites, producto]
      setFavorites(newFavorite)
    }else{
      const updateFavorite= favorites.filter((f)=> f.id !== producto.id)
      setFavorites(updateFavorite)
    }

  }




  const clearFavorite=()=>{
    setFavorites([])
  }

  return(
    <favoriteContext.Provider value={{ addFavorite,removeFavorite, clearFavorite, favorites}}>
        {children}
    </favoriteContext.Provider>
  )
}

export const useFavorite =()=>{
  const context= useContext(favoriteContext)
  if(!context)
    throw new Error("los favoritos deben usarse dentro del favoriteProvider")
  return context
}