
/* variables any: lo usamos cuando sabemos el tipo de dato que nos llega, o unknow que es mas seguro*/
const edad: number= 30 
const personas : string[]= ["julian", "esteban", "juancamilo"]
const edades: number[]= [20, 20, 21]

function recibirDato(dato:string):string{
  return dato
}


const  dato :unknown= recibirDato('julian')

if(typeof dato === 'string'){
  console.log( dato.toLowerCase())
}else{
  console.log('debe ser un texto')
}


/* interfaces: defien la estructura de un objeto: 1-propiedad y el tipo de dato */
interface personas{
  nombre:string;
  edad: number;
  email:string;
  activo: false;
  fechaNacimiento: Date;
}

/* es importante para asegurar la estructura de los objetos y es clave para las apis */


/* funciones: las variables con su tipo y lo que va a salir */
function sumar (a:number, b:number): number {
  return a + b
}


/* Crear menús, estados, configuraciones, botones, etc. con opciones limitadas. */
let direccion: "izquierda" | "derecha";
direccion = "izquierda";   // ✅
direccion = "arriba";      // ❌ ERROR


/* enum: sirve para declarar un conjunto  de valores posibles con nombre */

enum Rol {
  Admin,
  Usuario,
  Invitado
}
const UsuarioRol:Rol= Rol.Admin;

/* ejemplos de enum : Un enum es una lista cerrada de opciones con nombre, como un menú de selección.*/

enum EstadoPedido {
  pendiente= 'Pendiente',
  Enviado = 'Enviado',
  Entregago = 'Entregado',
}

/* void: significa que la funcion no devuelve nada */
/* usar enum: cuando sea un conjunto limitado de opciones */
function ProcesarPedido(estado: EstadoPedido):void{
   if(estado=== EstadoPedido.pendiente){
    console.log('el pedido aun no ha sido enviado')
   }
}