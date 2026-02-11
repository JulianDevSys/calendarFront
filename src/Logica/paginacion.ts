const usuarios = ["Ana", "Juan", "Luis", "Sofía", "Pedro", "Laura", "Carlos", "Marta", "Diego", "Nina"];



const Paginacion =(usuarios:[], paginaActual:number, ElementosPorPagina:number)=>{
  const startIndex = (paginaActual - 1) * ElementosPorPagina;
  const endIndex = startIndex + ElementosPorPagina;

  const usuariosPaginados= usuarios.slice(startIndex, endIndex);
  return usuariosPaginados;

  
}

console.log(Paginacion(usuarios,1,3));


