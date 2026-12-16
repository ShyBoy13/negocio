import type { ProductoTipo, ProductosTipo } from "@/types";
import styles from "./cobroProductos.module.scss";
import { useRef } from "react";

function Producto({
  producto,
  productoAccion,
}: {
  producto: ProductoTipo;
  productoAccion: (p_id: string, accion: string) => void;
}) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const seleccionarProducto = () => {
    if (producto._id) {
      productoAccion(producto._id, "seleccionar");
    }
  };

  const quitarProducto = (quitarTodos?: boolean) => {
    if (producto._id) {
      if (quitarTodos) productoAccion(producto._id, "quitarTodos");
      else productoAccion(producto._id, "quitar");
    }
  };

  const manejarClickQuitar = () => {
    quitarProducto(false);
  };

  const manejarPresionarQuitar = () => {
    timer.current = setTimeout(() => {
      quitarProducto(true);
    }, 800);
  };

  const manejarLevantarPresion = () => {
    if (timer.current) clearTimeout(timer.current);
  };

  const manejarSalirBoton = () => {
    if (timer.current) clearTimeout(timer.current);
  };

  return (
    <article onClick={seleccionarProducto} data-id={producto._id} className={styles["producto"]}>
      <div className={styles["nombre"]}>{producto.nombre}</div>
      <div className={styles["precio"]}>
        {producto.cantidad ? producto.cantidad * producto.precio : producto.precio}
      </div>
      <div className={styles["subrayado-completo"]}></div>
      <div className={styles["cantidad"]}>{producto.cantidad}</div>
      <div id={producto._id?.toString()} className={styles["acciones"]}>
        <button
          onClick={manejarClickQuitar}
          onPointerDown={manejarPresionarQuitar}
          onPointerUp={manejarLevantarPresion}
          onPointerLeave={manejarSalirBoton}
          className={styles["boton-quitar-producto"]}
        >
          —
        </button>
      </div>
    </article>
  );
}

export function ProductosCobro({
  productos,
  productoAccion,
}: {
  productos: ProductosTipo;
  productoAccion: (p_id: string, accion: string) => void;
}) {
  return (
    <section className={styles["productos-cobro"]}>
      {productos.map((producto: ProductoTipo) => (
        <Producto
          key={producto._id?.toString()}
          producto={producto}
          productoAccion={productoAccion}
        />
      ))}
    </section>
  );
}
