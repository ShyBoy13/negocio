import type { ProductosTipo, ProductoTipo } from "@/types";
import styles from "./cobroProductosBusqueda.module.scss";
import { useState } from "react";

function Producto({
  producto,
  productoAccion,
}: {
  producto: ProductoTipo;
  productoAccion: (p_id: string, accion: string) => void;
}) {
  const manejarSeleccionarProducto = () => {
    if (producto._id) {
      productoAccion(producto._id, "seleccionar");
    }
  };

  return (
    <article
      onClick={manejarSeleccionarProducto}
      data-id={producto._id}
      className={styles["producto"]}
    >
      <div className={styles["nombre"]}>{producto.nombre}</div>
      <div className={styles["subrayado-completo"]}></div>
    </article>
  );
}

export function BusquedaProductos({
  productos,
  productoAccion,
}: {
  productos: ProductosTipo;
  productoAccion: (p_id: string, accion: string) => void;
}) {
  const [busqueda, ponerBusqueda] = useState<string>("");

  const buscarProducto = (e: React.ChangeEvent<HTMLInputElement>) => {
    ponerBusqueda(e.target.value);
  };

  return (
    <section className={styles["buscar-productos-cont"]}>
      <div className={styles["buscar-producto-form"]}>
        <input
          onChange={buscarProducto}
          className={styles["buscar-producto-texto"]}
          type="text"
          placeholder="Buscar producto"
        />
        <output className={styles["productos-busqueda"]}>
          {productos
            .filter((producto: ProductoTipo) =>
              producto.nombre.toLowerCase().includes(busqueda.toLowerCase()),
            )
            .sort((p1, p2) => p1.nombre.charCodeAt(0) - p2.nombre.charCodeAt(0))
            .map((producto: ProductoTipo) => (
              <Producto
                key={producto._id?.toString()}
                productoAccion={productoAccion}
                producto={producto}
              />
            ))}
        </output>
      </div>
    </section>
  );
}

export default BusquedaProductos;
