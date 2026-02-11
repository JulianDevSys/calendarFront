export interface RegisterFormProps {
  name: string;
  lastname: string;
  typeDocumentId: number;
  documentNumber: string;
  departmentId: number;
  cityId: number;
  email: string;
  password: string;
  confirmPassword: string;
}


export interface RegisterResponse {
  userId: string;
  email: string;
  name: string;
  createdAt: string;
  token?: string; 
}


//////////////////////

export interface Department {
  id: number;
  nombre: string;
}

//////////////////////////
 export interface City {
  id: number;
  nombre: string;
  departamentoId: number;
 }

////////////////////////
  export interface TypeDocument {
  id: number; 
  nombre: string;
  }