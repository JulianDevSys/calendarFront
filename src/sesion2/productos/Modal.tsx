import type { Producto } from "./Productos";
import "./modal.css"

type ModalProductsProps = {
  Infoproducto: Producto;
  cerrar: () => void;
};

export default function ModalProducts({ Infoproducto, cerrar }: ModalProductsProps) {
  if (!Infoproducto) return null;

  return (
    <div className="modal-overlay" onClick={cerrar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={Infoproducto.imagen} alt={Infoproducto.name} />
        <div className="modal-content">
          <h2>{Infoproducto.name}</h2>
          <p><strong>Precio:</strong> ${Infoproducto.precio}</p>
          {Infoproducto.descuento && (
            <p><strong>Descuento:</strong> {Infoproducto.descuento}%</p>
          )}
          <p><strong>Categoría:</strong> {Infoproducto.categoria}</p>
          <p><strong>Subcategoría:</strong> {Infoproducto.subcategoria}</p>
          <p><strong>Descripción:</strong> {Infoproducto.descripcion}</p>
          <p><strong>Variantes:</strong> {Infoproducto.variantes.join(", ")}</p>
          <p><strong>Rating:</strong> ⭐ {Infoproducto.rating}</p>
        </div>
        <button className="cerrar" onClick={cerrar}>Cerrar</button>
      </div>
    </div>
  );
}
