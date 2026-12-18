import type { IngredienteTipo, IngredientesTipo, ProductoTipo, ProductosTipo } from "@/types";
import styles from "./cobroProductos.module.scss";
import { useRef } from "react";

/*
const Extra = ({ nombre, precio }: ExtraTipo) => {
  return (
    <div className={styles["extra"]}>
      <span>{nombre}</span>
      <span>{precio}</span>
    </div>
  );
};

const Extras = ({ extras }: { extras: ExtrasTipo }) => {
  if (extras) {
    return (
      <div className={styles["extras"]}>
        <p>extras</p>
        {extras.map((e, i) => (
          <Extra key={i} nombre={e.nombre} precio={e.precio} />
        ))}
      </div>
    );
  }
};
*/

const Ingrediente = ({ ingrediente }: { ingrediente: IngredienteTipo }) => {
  return (
    <div className={styles["ingrediente"]}>
      <span>{ingrediente.nombre}</span>
    </div>
  );
};

const Ingredientes = ({ ingredientes }: { ingredientes: IngredientesTipo }) => {
  if (ingredientes && ingredientes.length > 0) {
    return (
      <div className={styles["ingredientes"]}>
        <p>Ingredientes</p>
        {ingredientes.map((ig, i) => (
          <Ingrediente key={i} ingrediente={ig} />
        ))}
      </div>
    );
  }
};

function Producto({
  producto,
  productoAccion,
}: {
  producto: ProductoTipo;
  productoAccion?: (p_id: string, accion: string) => void;
}) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const productoRef = useRef<HTMLElement>(null);

  const manejarModificarProducto = () => {
    productoRef.current?.classList.add(styles["marcar-producto"]);
  };

  const manejarDejarModificarProducto = () => {
    productoRef.current?.classList.remove(styles["marcar-producto"]);
  };

  const quitarProducto = (quitarTodos?: boolean) => {
    if (productoAccion && producto._id) {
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
    <article
      ref={productoRef}
      onFocus={manejarModificarProducto}
      onBlur={manejarDejarModificarProducto}
      id={producto._id}
      className={styles["producto"]}
      tabIndex={0}
    >
      <div className={styles["valores"]}>
        <div className={styles["nombre"]}>{producto.nombre}</div>
        <div className={styles["precio"]}>
          ${producto.cantidad ? producto.cantidad * producto.precio : producto.precio}
        </div>
        <div className={styles["cantidad"]}>{producto.cantidad}</div>
        {productoAccion && (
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
        )}
      </div>
      <div className={styles["modificar-producto"]}>
        {producto.ingredientes.length > 0 && <Ingredientes ingredientes={producto.ingredientes} />}
      </div>
    </article>
  );
}

export function ProductosCobro({
  productos,
  productoAccion,
}: {
  productos: ProductosTipo;
  productoAccion?: (p_id: string, accion: string) => void;
}) {
  return (
    <section className={styles["productos"]}>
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
