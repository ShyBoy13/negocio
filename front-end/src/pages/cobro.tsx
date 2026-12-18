"use client";
import { useEffect, useRef, useState } from "react";
import { ProductosCobro } from "@/components/cobroProductos";
import { insertarCuentaServidor } from "@/api/cuentas";
import styles from "./cobro.module.scss";

import type { CuentaTipo, ProductoCuentaTipo, ProductosTipo } from "@/types/index.ts";
import { obtenerProductosServidor } from "@/api/productos";
import BusquedaProductos from "@/components/cobroProductosBusqueda";

const Categoria = ({
  categoria,
  seleccionarCategoria,
}: {
  categoria: string;
  seleccionarCategoria: (c: string) => void;
}) => {
  const seleccionarCategoriaRef = useRef<HTMLDivElement>(null);
  const manjearSeleccionarCategoria = () => {
    const seleccionarCategoriaElem = seleccionarCategoriaRef.current;
    if (seleccionarCategoriaElem && seleccionarCategoriaElem.dataset.categoria)
      seleccionarCategoria(seleccionarCategoriaElem.dataset.categoria);
  };

  return (
    <div
      ref={seleccionarCategoriaRef}
      onClick={manjearSeleccionarCategoria}
      data-categoria={categoria}
      className={styles["categoria"]}
    >
      {categoria}
    </div>
  );
};

const Categorias = ({
  productos,
  productoAccion,
}: {
  productos: ProductosTipo;
  productoAccion: (p_id: string, accion: string) => void;
}) => {
  const categorias = productos.reduce((arr: string[], p) => {
    if (!arr.includes(p.categoria)) return arr.concat(p.categoria);
    return arr;
  }, []);
  const [productosFiltrados, ponerProductosFiltrados] = useState<ProductosTipo>([]);
  const [categoriaSeleccionada, ponerCategoriaSeleccionada] = useState(false);

  const seleccionarCategoria = (categoria: string) => {
    ponerCategoriaSeleccionada(true);
    ponerProductosFiltrados(productos.filter((p) => p.categoria === categoria));
  };

  const volverCategorias = () => {
    ponerCategoriaSeleccionada(false);
  };

  if (categoriaSeleccionada) {
    return (
      <>
        <button onClick={volverCategorias} className={styles["boton-volver-categorias"]}>
          {"<"}
        </button>
        <BusquedaProductos productos={productosFiltrados} productoAccion={productoAccion} />
      </>
    );
  } else {
    return (
      <section className={styles["categorias"]}>
        {categorias.map((c) => (
          <Categoria categoria={c} seleccionarCategoria={seleccionarCategoria} />
        ))}
      </section>
    );
  }
};

const CuentaCliente = ({
  cuenta,
  terminarCuenta,
}: {
  cuenta: CuentaTipo;
  terminarCuenta: () => void;
}) => {
  const [pago, ponerPago] = useState(0);

  //const cambioRef = useRef<HTMLOutputElement>(null)
  const pagoDolarRef = useRef<HTMLInputElement>(null);
  const valorDolarRef = useRef<HTMLInputElement>(null);
  const pagoRef = useRef<HTMLInputElement>(null);

  const manejarTerminarCuenta = () => {
    if (confirm("La cuenta es correcta?")) terminarCuenta();
  };

  const calcularCambio = () => {
    console.log("calculando cambio");
    const pagoDolarElem = pagoDolarRef.current;
    const valorDolarElem = valorDolarRef.current;
    const pagoElem = pagoRef.current;
    console.log(pagoElem);

    let pagoDolar;
    let valorDolar;
    let valorDolarPesos = 0;
    let pagoPesos;

    if (pagoDolarElem && valorDolarElem && pagoElem) {
      console.log("calculando pago de dolares a pesos");
      pagoDolar = parseFloat(pagoDolarElem.value);
      valorDolar = parseFloat(valorDolarElem.value);
      pagoPesos = parseFloat(pagoElem.value);

      if (pagoDolar && valorDolar) {
        valorDolarPesos = pagoDolar * valorDolar;
      }
      //console.log('mxn: ', pago,'usd -> mxn: ', valorPesos)
      if (pagoPesos) {
        pagoPesos += valorDolarPesos;
        console.log(cuenta.total);
        ponerPago(pagoPesos);
        console.log(`Pago: ${pago}`);
      } else if (valorDolarPesos) {
        ponerPago(valorDolarPesos);
      } else {
        ponerPago(0);
      }
    }
  };

  return (
    <section className={styles["cuenta-cont"]}>
      <ProductosCobro productos={cuenta.productos} />
      <div className={styles["cuenta-total"]}>
        <span>Total: {cuenta.productos.length > 0 ? cuenta.total : 0}</span>
      </div>
      <div className={styles["cuenta-cambio"]}>
        <div className={styles["cuenta-cambio-contenido"]} onChange={calcularCambio}>
          <input
            onChange={calcularCambio}
            placeholder="MXN"
            className={styles["pago"]}
            ref={pagoRef}
            type="number"
            name="pago"
            id="cuenta-monto"
          />
          <Cambio pago={pago} totalProductos={cuenta.total} />
          <div className={styles["dolar-calculo"]}>
            <input
              placeholder="USD"
              className={styles["pago-dolar"]}
              ref={pagoDolarRef}
              type="number"
              name="pago-dolar"
              id="cuenta-monto"
            />
            <input
              className={styles["valor-dolar"]}
              ref={valorDolarRef}
              type="number"
              name="valor-dolar"
              placeholder="Valor"
              min={0}
            />
          </div>
        </div>
      </div>
      <button
        className={styles["cuenta-aceptar"]}
        disabled={cuenta.productos.length == 0}
        onClick={manejarTerminarCuenta}
      >
        Terminar
      </button>
    </section>
  );
};

const Cambio = ({ pago, totalProductos }: { pago: number; totalProductos: number }) => {
  const cambioRef = useRef<HTMLOutputElement>(null);

  useEffect(() => {
    if (cambioRef.current) {
      if (pago - totalProductos >= 0) {
        cambioRef.current.classList.add(styles["color-precio"]);
      } else {
        cambioRef.current.classList.remove(styles["color-precio"]);
      }
    }
  }, [pago, totalProductos]);
  return (
    <output id={styles["cambio-cont"]} ref={cambioRef}>
      <span>{(pago - totalProductos).toFixed(2)}</span>
    </output>
  );
};

export default function CobroPag() {
  const cuentaVacia: CuentaTipo = { productos: [], fecha: new Date(), total: 0 };
  const [cuenta, ponerCuenta] = useState<CuentaTipo>(cuentaVacia);
  const [productos, ponerProductos] = useState<ProductosTipo>([]);
  const [productosAceptados, ponerProductosAceptados] = useState(false);

  const agregarProducto = (id: string, accion: string) => {
    console.log(id, accion);
    if (!(id && accion === "seleccionar")) return;
    console.log("agregando producto");
    const cuentaProductosObj = Object.assign({}, cuenta);
    const productoRepetido = cuentaProductosObj.productos.find(
      (productoObj) => productoObj._id == id,
    );

    if (productoRepetido) {
      productoRepetido.cantidad += 1;
    } else {
      const producto: ProductoCuentaTipo = Object.assign(
        { cantidad: 1 },
        productos.find((p) => p._id == id),
      );
      cuentaProductosObj.productos.push(producto);
    }
    cuentaProductosObj.total = cuentaProductosObj.productos.reduce(
      (total, producto) => total + producto.precio * producto.cantidad,
      0,
    );
    console.log(cuentaProductosObj);
    ponerCuenta(cuentaProductosObj);
  };

  const quitarProducto = (id: string, accion: string) => {
    if (!id) return console.error("No se pudo encontrar el producto a eliminar");
    const cuentaProductosObj = Object.assign({}, cuenta);
    const producto = cuentaProductosObj.productos.find((p) => p._id === id);

    if (producto) {
      if (accion === "quitar" && producto.cantidad > 0) {
        producto.cantidad -= 1;
      } else if (accion === "quitarTodos") {
        producto.cantidad = 0;
      }
      if (producto.cantidad < 1) {
        cuentaProductosObj.productos = cuenta.productos.filter((producto) => producto._id !== id);
      }
    }
    cuentaProductosObj.total = cuentaProductosObj.productos.reduce(
      (total, producto) => total + producto.precio * producto.cantidad,
      0,
    );
    ponerCuenta(cuentaProductosObj);
  };

  const aceptarCuenta = () => {
    console.log("aceptar cuenta");
    ponerProductosAceptados(!productosAceptados);
  };

  const terminarCuenta = () => {
    const cuentaNueva = Object.assign({}, cuenta);
    cuentaNueva.fecha = new Date();
    insertarCuentaServidor(cuentaNueva);
    ponerCuenta(cuentaVacia);
    ponerProductosAceptados(false);
  };

  useEffect(() => {
    obtenerProductosServidor().then((ps) => {
      ponerProductos(ps);
    });
  }, []);

  return (
    <main className={styles["cobro-app"]}>
      <Categorias productos={productos} productoAccion={agregarProducto} />
      {cuenta.productos.length > 0 && (
        <div className={styles["productos-cliente"]}>
          <ProductosCobro productos={cuenta.productos} productoAccion={quitarProducto} />
          <button className={styles["aceptar-cuenta"]} onClick={aceptarCuenta}>
            {productosAceptados ? <span className={styles["cancelar"]}>✖</span> : "✔"}
          </button>
        </div>
      )}
      {productosAceptados && <CuentaCliente cuenta={cuenta} terminarCuenta={terminarCuenta} />}
    </main>
  );
}
