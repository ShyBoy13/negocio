import type { Extras, Ingredientes, Producto, Productos } from "../types";
import styles from "./productos-gestion.module.scss";
import {
  insertarProductoServidor,
  eliminarProductoServidor,
  obtenerProductosServidor,
} from "@/api/productos";
import { Ingrediente, Gestion } from "@/components/productosLista";
import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";

const AgregarProducto = ({
  agregarProducto,
}: {
  agregarProducto: (n: string, p: number) => void;
}) => {
  const agregarProductoRef = useRef<HTMLFormElement>(null);
  const precioProductoRef = useRef<HTMLInputElement>(null);
  const botonAgregarProductoRef = useRef<HTMLInputElement>(null);
  const nombreProductoEntrada = useRef<HTMLInputElement>(null);

  const agregarProductoForm = agregarProductoRef.current;

  const manejarAgregarProducto = (
    e: MouseEvent<HTMLFormElement> | React.ChangeEvent<HTMLDivElement>,
  ) => {
    e.preventDefault();
    // CODIGO MEJORABLE
    // Cambiar los formularios por elementos normales y buscar los eementos por el "name"
    // Ver si hay una mejor forma de hacer la verificacion de los inputs
    // Cambiar el 'precio' de los ingredientes por COSTO
    const precioProductoElem = precioProductoRef.current;

    if (e.target instanceof HTMLInputElement && agregarProductoForm && precioProductoElem) {
      const elementosProductoForm = agregarProductoForm.elements;
      const precioProducto = parseFloat(precioProductoElem.value);

      const nombreProducto = (
        elementosProductoForm.namedItem("nombre-producto") as HTMLInputElement
      ).value;

      if (
        e.target === botonAgregarProductoRef.current &&
        nombreProducto !== "" &&
        precioProducto &&
        agregarProductoForm.checkValidity() &&
        confirm("Esta seguro de agregar el producto: " + nombreProducto)
      ) {
        //Cambiar para que use un producto de parametro
        //O hacer una funcion en alguna parte que genere el objeto de un producto
        agregarProducto(nombreProducto, precioProducto);
      }
    }
  };

  const manejarAprobarProducto = () => {
    if (botonAgregarProductoRef.current && agregarProductoForm) {
      if (agregarProductoForm.checkValidity()) {
        botonAgregarProductoRef.current.disabled = false;
      } else {
        botonAgregarProductoRef.current.disabled = true;
      }
    }
  };
  return (
    <form
      ref={agregarProductoRef}
      className={styles["agregar-producto"]}
      onClick={manejarAgregarProducto}
      onChange={manejarAprobarProducto}
    >
      <input
        className={styles["nombre"]}

        name="nombre-producto"
        ref={nombreProductoEntrada}
        required
        type="text"
        placeholder="Nombre"
      />
      <input
        className={styles["precio"]}
        required
        name="precio-producto"
        ref={precioProductoRef}
        type="number"
        placeholder="Precio"
      />
      <input
        ref={botonAgregarProductoRef}
        className={styles["aceptar"]}
        name="agregar-producto"
        type="submit"
        disabled
        value="Agregar Producto"
      />
    </form>
  );
};

const AgregarIngredientes = ({
  ingredientes,
  agregarIngrediente,
}: {
  ingredientes: Ingredientes;
  agregarIngrediente: (nombre: string, costo: number, cantidad: number, medida: string) => void;
}) => {
  const agregarIngredientesRef = useRef<HTMLFormElement>(null);
  const botonAgregarIgredienteRef = useRef<HTMLInputElement>(null);

  const agregarIngredientesForm = agregarIngredientesRef.current;

  const manejarAgregarIngrediente = (e: React.PointerEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!(e.target instanceof HTMLInputElement && agregarIngredientesForm)) return;
    const elementosGastoFormulario = agregarIngredientesForm.elements;

    if (e.target === botonAgregarIgredienteRef.current && agregarIngredientesForm.checkValidity()) {
      console.log("Nuevo ingrediente");
      const nombreElem = elementosGastoFormulario.namedItem(
        "nombre-ingrediente",
      ) as HTMLInputElement;
      const costoElem = elementosGastoFormulario.namedItem("costo-ingrediente") as HTMLInputElement;
      const cantidadElem = elementosGastoFormulario.namedItem(
        "cantidad-ingrediente",
      ) as HTMLInputElement;
      const medidaElem = elementosGastoFormulario.namedItem(
        "medida-ingrediente",
      ) as HTMLInputElement;
      const entradas = [nombreElem, costoElem, cantidadElem, medidaElem];

      console.log("entradas", entradas);
      agregarIngrediente(
        nombreElem.value,
        parseFloat(costoElem.value),
        parseFloat(cantidadElem.value),
        medidaElem.value,
      );

      entradas.forEach((entrada) => {
        entrada.value = entrada.defaultValue;
      });

      botonAgregarIgredienteRef.current.disabled = true;
    }
  };

  const manejarAprobarIngrediente = () => {
    if (botonAgregarIgredienteRef.current && agregarIngredientesForm) {
      if (agregarIngredientesForm.checkValidity()) {
        botonAgregarIgredienteRef.current.disabled = false;
      } else {
        botonAgregarIgredienteRef.current.disabled = true;
      }
    }
  };

  useEffect(() => {
    console.log("Ingredientes", ingredientes);
  }, [ingredientes]);

  return (
    <form
      ref={agregarIngredientesRef}
      onChange={manejarAprobarIngrediente}
      className={styles["agregar-ingredientes"]}
      onClick={manejarAgregarIngrediente}
    >
      <input
        className={styles["nombre"]}
        required
        type="text"
        name="nombre-ingrediente"
        placeholder="nombre"
      />
      <input
        className={styles["costo"]}
        type="number"
        name="costo-ingrediente"
        min="0"
        step="0.01"
        placeholder="costo"
      />
      <input
        className={styles["cantidad"]}
        type="number"
        name="cantidad-ingrediente"
        placeholder="cantidad"
      />
      <input
        className={styles["medida"]}
        type="text"
        name="medida-ingrediente"
        placeholder="medida"
      />
      <input
        id={styles["boton-agregar-ingrediente"]}
        ref={botonAgregarIgredienteRef}
        disabled
        type="button"
        value="agregar un ingrediente"
      />
      <output className={styles["ingredientes-formulario"]}>
        {ingredientes.map((ingrediente, i) => (
          <Ingrediente key={i} ingrediente={ingrediente} />
        ))}
      </output>
    </form>
  );
};

const AgregarExtras = ({
  extras,
  agregarExtra,
}: {
  extras: Extras;
  agregarExtra: (nombre: string, precio: number, costo: number) => void;
}) => {
  const botonAgregarExtraRef = useRef<HTMLInputElement>(null);
  const agregarExtraRef = useRef<HTMLFormElement>(null);

  const agregarExtraForm = agregarExtraRef.current;

  const manejarAgregarExtra = (e: MouseEvent<HTMLFormElement>) => {
    if (e.target instanceof HTMLInputElement && agregarExtraForm) {
      if (e.target === botonAgregarExtraRef.current && agregarExtraForm.checkValidity()) {
        const nombre =
          agregarExtraForm.querySelector<HTMLInputElement>('[name="nombre-extra"]')?.value;
        const precio =
          agregarExtraForm.querySelector<HTMLInputElement>('[name="precio-extra"]')?.value;
        const costo =
          agregarExtraForm.querySelector<HTMLInputElement>('[name="costo-extra"]')?.value;

        console.log(nombre, precio, costo);
        if (nombre && precio && costo) {
          const precioNumero = isNaN(parseFloat(precio)) ? 0 : parseFloat(costo);
          const costoNumero = isNaN(parseFloat(costo)) ? 0 : parseFloat(costo);

          agregarExtra(nombre, precioNumero, costoNumero);
        }
      }
    }
  };

  const manejarAprobarExtra = () => {
    if (botonAgregarExtraRef.current && agregarExtraForm) {
      if (agregarExtraForm.checkValidity()) {
        botonAgregarExtraRef.current.disabled = false;
      } else {
        botonAgregarExtraRef.current.disabled = true;
      }
    }
  };

  return (
    <form
      ref={agregarExtraRef}
      className={styles["agregar-extras"]}
      onChange={manejarAprobarExtra}
      onClick={manejarAgregarExtra}
    >
      <input
        className={styles["nombre"]}
        required
        type="text"
        name="nombre-extra"
        placeholder="Nombre"
      />
      <input
        className={styles["precio"]}
        required
        type="number"
        name="precio-extra"
        min="0"
        step="0.01"
        placeholder="Precio"
      />
      <input
        className={styles["costo"]}
        type="number"
        required
        name="costo-extra"
        placeholder="Costo"
      />
      <input
        id={styles["boton-agregar-extra"]}
        ref={botonAgregarExtraRef}
        disabled
        type="button"
        value="Agregar un extra"
      />
      <output>
        {extras.map((e, i) => (
          <p key={i}>{e.nombre}</p>
        ))}
      </output>
    </form>
  );
};

const ProductoFormulario = ({
  agregarProductoSv,
}: {
  agregarProductoSv: (ings: Ingredientes, nombre: string, precio: number, extras: Extras) => void;
}) => {
  const [ingredientes, ponerIngredientes] = useState<Ingredientes>([]);
  const [extras, ponerExtras] = useState<Extras>([]);

  const agregarProducto = (nombre: string, precio: number) => {
    agregarProductoSv(ingredientes, nombre, precio, extras);
  };

  const agregarIngrediete = (nombre: string, costo: number, cantidad: number, medida: string) => {
    if (nombre !== "") {
      ponerIngredientes(
        ingredientes.concat({
          nombre,
          costo: costo >= 0 ? costo : 0,
          cantidad: cantidad >= 0 ? cantidad : 0,
          medida,
        }),
      );
    }
  };

  const agregarExtra = (nombre: string, precio: number, costo: number) => {
    ponerExtras(
      extras.concat({
        nombre: nombre,
        costo: costo,
        precio: precio,
      }),
    );
  };
  // CODIGO MEJORABLE
  // Cambiar los formularios por elementos normales y buscar los eementos por el "name"
  // Ver si hay una mejor forma de hacer la verificacion de los inputs
  // Cambiar el 'precio' de los ingredientes por COSTO
  //

  return (
    <section className={styles["agregar-producto-contenedor"]}>
      <div className={styles["formulario-producto"]}>
        <AgregarProducto agregarProducto={agregarProducto} />
        <AgregarIngredientes ingredientes={ingredientes} agregarIngrediente={agregarIngrediete} />
        <AgregarExtras extras={extras} agregarExtra={agregarExtra} />
      </div>
    </section>
  );
};

export default function GestionPag() {
  const [productos, ponerProductos] = useState<Productos>([]);

  const eliminarProducto1 = (e: React.MouseEvent<HTMLElement>) => {
    const productoId = e.target instanceof HTMLButtonElement && e.target.parentElement?.id;
    if (productoId) eliminarProductoServidor(productoId);
    ponerProductos(productos.filter((p) => p._id !== productoId));
  };

  const agregarProductoSv = async (
    ingredientes: Ingredientes,
    nombre: string,
    precio: number = 0,
    extras: Extras,
  ) => {
    const producto: Producto = {
      _id: undefined,
      ingredientes,
      nombre,
      precio,
      extras,
    };
    const productoId = await insertarProductoServidor(producto);
    if (productoId) {
      producto._id = productoId;
      ponerProductos(productos.concat(producto));
      console.log(producto);
    }
  };

  const verIngredientes = (_: Producto, elem: RefObject<HTMLElement>) => {
    console.log(elem);
    //elem.current.classList.toggle(styles['expandir'])
  };

  useEffect(() => {
    obtenerProductosServidor().then(ponerProductos);
  }, []);

  return (
    <main id={styles.main}>
      <ProductoFormulario agregarProductoSv={agregarProductoSv} />
      <section className={styles["productos-contenedor"]}>
        <article className={styles["cabecera"]}>
          <div className={styles["nombre"]}>Nombre</div>
          <div className={styles["precio"]}>Precio</div>
        </article>
        <Gestion
          productos={productos}
          props={{
            productoClick: verIngredientes,
            componenteAcciones: (
              <button className={styles["boton"]} onClick={eliminarProducto1}>
                x
              </button>
            ),
          }}
        />
      </section>
    </main>
  );
}
