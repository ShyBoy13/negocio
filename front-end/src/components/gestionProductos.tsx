import type {
  ExtraTipo,
  ExtrasTipo,
  IngredienteTipo,
  IngredientesTipo,
  ProductoTipo,
  ProductosTipo,
} from "@/types";
import styles from "./gestionProductos.module.scss";

const Extra = ({ nombre, precio, costo }: ExtraTipo) => {
  return (
    <div className={styles["extra"]}>
      <span>{nombre}</span>
      <span>{precio}</span>
      <span>{costo}</span>
    </div>
  );
};

const Extras = ({ extras }: { extras: ExtrasTipo }) => {
  if (extras) {
    return (
      <div className={styles["extras"]}>
        <p>extras</p>
        {extras.map((e, i) => (
          <Extra key={i} nombre={e.nombre} precio={e.precio} costo={e.costo} />
        ))}
      </div>
    );
  }
};

const Ingrediente = ({ ingrediente }: { ingrediente: IngredienteTipo }) => {
  return (
    <div className={styles["ingrediente"]}>
      <span>{ingrediente.nombre}</span>
      <span>${ingrediente.costo}</span>
      <span>
        {ingrediente.cantidad} {ingrediente.medida}
      </span>
    </div>
  );
};

const Ingredientes = ({ ingredientes }: { ingredientes: IngredientesTipo }) => {
  if (ingredientes && ingredientes.length > 0) {
    return (
      <div className={styles["ingredientes"]}>
        <p>ingredientes</p>
        {ingredientes.map((ig, i) => (
          <Ingrediente key={i} ingrediente={ig} />
        ))}
        <p>Costo Total: ${ingredientes.reduce((total, is) => is.costo + total, 0)}</p>
      </div>
    );
  }
};

const Producto = ({
  producto,
  productoAccion,
}: {
  producto: ProductoTipo;
  productoAccion: (p_id: string, accion: string) => void;
}) => {
  const manejarEliminarProducto = () => {
    if (producto._id) productoAccion(producto._id, "eliminar");
  };
  let ingredientes;
  let extras;

  if (producto.ingredientes && producto.ingredientes?.length > 0) {
    ingredientes = <Ingredientes ingredientes={producto.ingredientes} />;
  }

  if (producto.extras && producto.extras?.length > 0) {
    extras = <Extras extras={producto.extras} />;
  }

  if (producto.ingredientes && producto.extras) {
    return (
      <article className={styles["producto"]}>
        <div className={styles["principal"]}>
          <div className={styles["nombre"]}>{producto.nombre}</div>
          <div className={styles["categoria"]}>{producto.categoria}</div>
          <div className={styles["precio"]}>{producto.precio}</div>
          <div id={producto._id?.toString()} className={styles["acciones"]}>
            <button className={styles["accion"]} onClick={manejarEliminarProducto}>
              -
            </button>
          </div>
        </div>
        {ingredientes || extras ? (
          <div className={styles["secundario"]}>
            {ingredientes}
            {extras}
          </div>
        ) : undefined}
      </article>
    );
  }
};

const GestionProductos = ({
  productos,
  productoAccion,
}: {
  productos: ProductosTipo;
  productoAccion: (p_id: string, accion: string) => void;
}) => {
  console.log(productos);
  return (
    <section className={styles["productos-gestion"]}>
      {productos.map((producto: ProductoTipo) => (
        <Producto
          key={producto._id?.toString()}
          producto={producto}
          productoAccion={productoAccion}
        />
      ))}
    </section>
  );
};

export { GestionProductos as default, Ingredientes };
