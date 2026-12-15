"use client";
import { useEffect, useRef, type RefObject } from "react";
import type {
  Producto,
  ProductosProps,
  Productos,
  Ingrediente,
  Ingredientes,
  Extra,
  Extras,
} from "@/types/index.ts";
import styles from "./productosLista.module.scss";

interface IngredienteProps {
  costoIndividual?: boolean;
  medida?: boolean;
}

function Extra({ nombre, precio, costo }: Extra) {
  return (
    <div className={styles["extra"]}>
      <span>{nombre}</span>
      <span>{precio}</span>
      <span>{costo}</span>
    </div>
  );
}

function Extras({ extras }: { extras: Extras }) {
  return (
    <div className={styles["extras"]}>
      <p>extras</p>
      {extras.map((e, i) => (
        <Extra key={i} nombre={e.nombre} precio={e.precio} costo={e.costo} />
      ))}
    </div>
  );
}

export function Ingrediente({
  ingrediente,
  props,
}: {
  ingrediente: Ingrediente;
  props?: IngredienteProps;
}) {
  return (
    <div className={styles["ingrediente"]}>
      <span>{ingrediente.nombre}</span>
      {props?.costoIndividual ? <span>${ingrediente.costo}</span> : undefined}
      {props?.medida ? (
        <span>
          {ingrediente.cantidad} {ingrediente.medida}
        </span>
      ) : undefined}
    </div>
  );
}

function Ingredientes({
  ingredientes,
  total,
  ref,
}: {
  ingredientes: Ingredientes;
  total?: number;
  ref: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div ref={ref} className={styles["ingredientes"]}>
      <p>ingredientes</p>
      {ingredientes.map((ig, i) => (
        <Ingrediente key={i} ingrediente={ig} props={{ costoIndividual: true, medida: true }} />
      ))}
      <p>Total: ${total}</p>
    </div>
  );
}

// Cambiar para que props.productoClick acepte cualquier tipo en la ref de elem
function Producto({
  producto,
  tipo,
  props,
}: {
  producto: Producto;
  tipo?: string;
  mostrarIngredientes?: boolean;
  mostrarExtras?: boolean;
  props: ProductosProps;
}) {
  const ingredientesElemRef = useRef<HTMLDivElement>(null);

  const nombreElem = <div className={styles["nombre"]}>{producto.nombre}</div>;

  const precioElem = (
    <div className={styles["precio"]}>
      {producto.cantidad ? producto.cantidad * producto.precio : producto.precio}
    </div>
  );

  const componenteAccionesElem = props.componenteAcciones && (
    <div id={producto._id?.toString()} className={styles["acciones"]}>
      {props.componenteAcciones}
    </div>
  );

  const ingredientesElem = producto.ingredientes && producto.ingredientes.length > 0 && (
    <Ingredientes
      ref={ingredientesElemRef}
      ingredientes={producto.ingredientes}
      total={producto.costo}
    />
  );

  const extrasElem = producto.extras && producto.extras.length > 0 && (
    <Extras extras={producto.extras} />
  );

  const separadorElem = <div className={styles["subrayado-completo"]}></div>;
  const cantidadElem = <div className={styles["cantidad"]}>{producto.cantidad}</div>;

  let contenido;

  const seleccionarProducto = () => {
    if (props.productoClick) {
      props.productoClick(producto, ingredientesElemRef);
    }
  };

  if (tipo === "gestion") {
    contenido = (
      <>
        <div className={styles["principal"]}>
          {nombreElem}
          {precioElem}
          {componenteAccionesElem}
        </div>
        <div className={styles["secundario"]}>
          {ingredientesElem}
          {extrasElem}
        </div>
      </>
    );
  } else if (tipo === "cobro") {
    contenido = (
      <>
        {nombreElem}
        {precioElem}
        {separadorElem}
        {cantidadElem}
        {componenteAccionesElem}
      </>
    );
  } else if (tipo === "busqueda-cuenta") {
    contenido = (
      <>
        {nombreElem}
        {precioElem}
      </>
    );
  } else if (tipo === "busqueda") {
    contenido = (
      <>
        {nombreElem}
        {precioElem}
      </>
    );
  } else {
    contenido = (
      <>
        {precioElem}
        {nombreElem}
        {separadorElem}
        {cantidadElem}
        {ingredientesElem}
        {extrasElem}
        {componenteAccionesElem}
      </>
    );
  }
  return (
    <article onClick={seleccionarProducto} data-id={producto._id} className={styles["producto"]}>
      {contenido}
    </article>
  );
}

export function Gestion({ productos, props }: { productos: Productos; props: ProductosProps }) {
  console.log(productos);
  return (
    <section className={styles["productos-gestion"]}>
      {productos.map((producto: Producto) => (
        <Producto key={producto._id?.toString()} producto={producto} tipo="gestion" props={props} />
      ))}
    </section>
  );
}

export function Cobro({ productos, props }: { productos: Productos; props: ProductosProps }) {
  return (
    <section className={styles["productos-cobro"]}>
      {productos.map((producto: Producto) => (
        <Producto key={producto._id?.toString()} producto={producto} tipo="cobro" props={props} />
      ))}
    </section>
  );
}

export function Busqueda({
  productos,
  busqueda,
  props,
}: {
  productos: Productos;
  busqueda: string;
  props: ProductosProps;
}) {
  return (
    <section>
      {busqueda !== "" &&
        productos
          .filter((producto: Producto) =>
            producto.nombre.toLowerCase().includes(busqueda.toLowerCase()),
          )
          .map((producto: Producto) => (
            <Producto
              key={producto._id?.toString()}
              tipo="busqueda"
              producto={producto}
              props={props}
            />
          ))}
    </section>
  );
}

export function BusquedaCuenta({
  productos,
  busqueda,
  props,
}: {
  productos: Productos;
  busqueda: string;
  props: ProductosProps;
}) {
  const ordenarProductos = (ps: Productos) => {
    const productos = ps.sort((p1, p2) => {
      return p1.nombre.charCodeAt(0) - p2.nombre.charCodeAt(0);
    });
    console.log("ordernar productos", productos);
  };

  useEffect(() => {
    ordenarProductos(productos);
  });

  return (
    <section className={styles["productos-busqueda-cuenta"]}>
      {productos
        .filter((producto: Producto) =>
          producto.nombre.toLowerCase().includes(busqueda.toLowerCase()),
        )
        .sort((p1, p2) => p1.nombre.charCodeAt(0) - p2.nombre.charCodeAt(0))
        .map((producto: Producto) => (
          <Producto
            key={producto._id?.toString()}
            tipo="busqueda-cuenta"
            producto={producto}
            props={props}
          />
        ))}
    </section>
  );
}

export function Gastos({
  productos,
  busqueda,
  props,
}: {
  productos: Productos;
  busqueda: string;
  props: ProductosProps;
}) {
  console.log("busqueda", busqueda);
  return (
    <section className={styles["productos-gastos"]}>
      {busqueda !== "" &&
        productos
          .filter((producto: Producto) =>
            producto.nombre.toLowerCase().includes(busqueda.toLowerCase()),
          )
          .map((producto: Producto) => (
            <Producto key={producto._id?.toString()} producto={producto} props={props} />
          ))}
    </section>
  );
}

// Cuando se utilice este componente se le tiene que poner un padre para poner espacios y colores del fondo.
// Para modificar cosas generales de los productos se usa el atributo data-tipo-producto con el valor del tipo de producto [gestion, cuenta, buscar] de segun la propiedad productoTipo del componente
// tambien se puede dejar vacio
