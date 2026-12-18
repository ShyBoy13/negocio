import type { ExtrasTipo, IngredientesTipo, ProductoTipo, ProductosTipo } from "../types";
import styles from "./gestion.module.scss";
import {
  insertarProductoServidor,
  eliminarProductoServidor,
  obtenerProductosServidor,
} from "@/api/productos";
import GestionProductos, { Ingredientes } from "@/components/gestionProductos";
import { useEffect, useRef, useState, type MouseEvent } from "react";

const productoVacio: ProductoTipo = {
  _id: "",
  nombre: "",
  categoria: "",
  precio: 0,
  costo: 0,
  cantidad: 0,
  ingredientes: [],
  extras: [],
};

const AgregarProducto = ({
  agregarProducto,
}: {
  agregarProducto: (n: string, p: number, c: string) => void;
}) => {
  const agregarProductoRef = useRef<HTMLFormElement>(null);
  const precioProductoRef = useRef<HTMLInputElement>(null);
  const nombreProductoRef = useRef<HTMLInputElement>(null);
  const categoriaProductoRef = useRef<HTMLInputElement>(null);
  const botonAgregarProductoRef = useRef<HTMLInputElement>(null);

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
      const precioProducto = parseFloat(precioProductoElem.value);

      const nombreProducto = nombreProductoRef.current?.value;

      let categoriaProducto = categoriaProductoRef.current?.value;
      if (categoriaProducto === "") categoriaProducto = "otros";

      console.log(categoriaProducto);
      if (
        e.target === botonAgregarProductoRef.current &&
        nombreProducto &&
        precioProducto &&
        categoriaProducto &&
        agregarProductoForm.checkValidity() &&
        confirm("Esta seguro de agregar el producto: " + nombreProducto)
      ) {
        //Cambiar para que use un producto de parametro
        //O hacer una funcion en alguna parte que genere el objeto de un producto
        if (nombreProducto !== "") {
          agregarProducto(nombreProducto, precioProducto, categoriaProducto);
        }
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
        ref={nombreProductoRef}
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
        className={styles["categoria"]}
        name="categoria-producto"
        ref={categoriaProductoRef}
        type="text"
        placeholder="Categoria"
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
  ingredientes: IngredientesTipo;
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
        <Ingredientes ingredientes={ingredientes} />
      </output>
    </form>
  );
};

const AgregarExtras = ({
  extras,
  agregarExtra,
}: {
  extras: ExtrasTipo;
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
        if (nombre && precio) {
          const precioNumero = isNaN(parseFloat(precio)) ? 0 : parseFloat(precio);
          let costoNumero = 0;
          if (costo) costoNumero = isNaN(parseFloat(costo)) && parseFloat(costo);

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
      <input className={styles["costo"]} type="number" name="costo-extra" placeholder="Costo" />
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
  agregarProductoSv: (p: ProductoTipo) => void;
}) => {
  const [ingredientes, ponerIngredientes] = useState<IngredientesTipo>([]);
  const [extras, ponerExtras] = useState<ExtrasTipo>([]);

  const agregarProducto = (nombre: string, precio: number, categoria: string) => {
    console.log(nombre, precio, categoria);
    const productoNuevo = Object.assign({}, productoVacio);
    productoNuevo.ingredientes = ingredientes;
    productoNuevo.extras = extras;
    productoNuevo.nombre = nombre.trim().toLowerCase();
    productoNuevo.precio = precio;
    productoNuevo.categoria = categoria.trim().toLowerCase();
    agregarProductoSv(productoNuevo);
  };

  const agregarIngrediete = (nombre: string, costo: number, cantidad: number, medida: string) => {
    if (nombre !== "") {
      ponerIngredientes(
        ingredientes.concat({
          nombre: nombre.trim().toLowerCase(),
          costo: costo >= 0 ? costo : 0,
          cantidad: cantidad >= 0 ? cantidad : 0,
          medida: medida.trim().toLowerCase(),
        }),
      );
    }
  };

  const agregarExtra = (nombre: string, precio: number, costo: number) => {
    ponerExtras(
      extras.concat({
        nombre: nombre.trim().toLowerCase(),
        costo: costo,
        precio: precio,
      }),
    );
  };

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
  const [productos, ponerProductos] = useState<ProductosTipo>([]);

  const eliminarProducto = (id: string, accion: string) => {
    if (id && accion === "eliminar") {
      eliminarProductoServidor(id);
      ponerProductos(productos.filter((p) => p._id !== id));
    }
  };

  const agregarProductoSv = async (producto: ProductoTipo) => {
    const productoId = (await insertarProductoServidor(producto)).id;
    if (productoId) {
      const productoNuevo = {
        ...producto,
      };
      productoNuevo._id = productoId;
      ponerProductos(productos.concat(productoNuevo));
    }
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
          <div className={styles["categoria"]}>Categoria</div>
          <div className={styles["precio"]}>Precio</div>
        </article>
        <GestionProductos productos={productos} productoAccion={eliminarProducto} />
      </section>
    </main>
  );
}
