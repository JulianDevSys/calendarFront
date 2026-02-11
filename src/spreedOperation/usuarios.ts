
  export  interface direccion{
    calle: string;
    ciudad: string;
    codigo_postal: string;
    pais: string;
  }
  
  export interface Usuario {
    id: string;
    nombre: string;
    apellido: string;
    telefono: string; 
    direccion: direccion;
    apodo?: string; 
    imagen?: string; 
    email?: string; 
    fecha_nacimiento?: string; 
    activo?: boolean; 
  }



  export const usuarios: Usuario[] = [
  {
    id: "d9a1b7e0-85fa-4c67-b219-4e4f8a5a1a01",
    nombre: "Juan",
    apellido: "Pérez",
    telefono: "+34 600 123 456",
    direccion: {
      calle: "Calle Mayor 123",
      ciudad: "Madrid",
      codigo_postal: "28013",
      pais: "España"
    },
    apodo: "Juanki",
    imagen: "https://example.com/imagenes/juanperez.jpg",
    email: "juan.perez@example.com",
    fecha_nacimiento: "1990-05-15",
    activo: true
  },
  {
    id: "8cb1f37c-e6a9-4b41-a1f9-bcc90e2f9f78",
    nombre: "Laura",
    apellido: "Gómez",
    telefono: "+54 911 2345 6789",
    direccion: {
      calle: "Av. Córdoba 456",
      ciudad: "Buenos Aires",
      codigo_postal: "C1054",
      pais: "Argentina"
    },
    apodo: "Lau",
    imagen: "https://example.com/imagenes/lauragomez.png",
    email: "laura.gomez@example.com",
    fecha_nacimiento: "1988-11-30",
    activo: false
  },
  {
    id: "e57f2c3b-3e6b-4d5f-99e4-725fbbd32972",
    nombre: "Carlos",
    apellido: "Ramírez",
    telefono: "+52 55 1234 5678",
    direccion: {
      calle: "Calle Reforma 789",
      ciudad: "Ciudad de México",
      codigo_postal: "06600",
      pais: "México"
    },
    apodo: "Charlie",
    imagen: "https://example.com/imagenes/carlosramirez.webp",
    email: "carlos.ramirez@example.com",
    fecha_nacimiento: "1995-07-22",
    activo: true
  }
];
