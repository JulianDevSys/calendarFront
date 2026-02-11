import { useState } from "react";
import type { TypeDocument } from "../components/register.type";
import { getTypeDocument } from "../../services/register/getTypeDocument";



export const useTypeDocument = () => {
  const [typeDocument, setTypeDocument] = useState<TypeDocument[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);


  const fetchTypeDocuments = async() => {
    setLoading(true);
     try{
      const response= await getTypeDocument();
      setTypeDocument(response);
      setError(null);
     }catch(err){
      console.error("Error al cargar tipos de documento:", err);
      setError("error al cargar los tipos de documentos");
     } finally{
      setLoading(false);
     }
  }

  return { typeDocument, loading, error, fetchTypeDocuments };
}