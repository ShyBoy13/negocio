"use client";
import { useEffect, useRef, useState } from "react";
import { ProductosCobro } from "@/components/cobroProductos";
import { insertarCuentaServidor } from "@/api/cuentas";
import styles from "./cobro.module.scss";

import type { CuentaTipo, ProductoCuentaTipo, ProductosTipo } from "@/types/index.ts";
import { obtenerProductosServidor } from "@/api/productos";
import BusquedaProductos from "@/components/cobroProductosBusqueda";

const CuentaCliente = ({
  cuenta,
  mandarCuenta,
  productoAccion,
}: {
  cuenta: CuentaTipo;
  mandarCuenta: () => void;
  productoAccion: (p_id: string, accion: string) => void;
}) => {
  const [pago, ponerPago] = useState(0);

  //const cambioRef = useRef<HTMLOutputElement>(null)
  const pagoDolarRef = useRef<HTMLInputElement>(null);
  const valorDolarRef = useRef<HTMLInputElement>(null);
  const pagoRef = useRef<HTMLInputElement>(null);

  const aceptarCuenta = () => {
    if (confirm("La cuenta es correcta?")) mandarCuenta();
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
      <div className={styles["cuenta-productos-cont"]}>
        <ProductosCobro productos={cuenta.productos} productoAccion={productoAccion} />
      </div>
      <div className={styles["cuenta-total"]}>
        <span>Total: {cuenta.productos.length > 0 ? cuenta.total : 0}</span>
      </div>
      <div className={styles["cuenta-cambio"]}>
        <div className={styles["cuenta-cambio-contenido"]} onChange={calcularCambio}>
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
        </div>
      </div>
      <button
        className={styles["cuenta-aceptar"]}
        disabled={cuenta.productos.length == 0}
        onClick={aceptarCuenta}
      >
        Aceptar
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

  const agregarProducto = (id: string, accion: string) => {
    if (!(id && accion === "seleccionar")) return;
    const cuentaProductosObj = Object.assign({}, cuenta);
    const productoRepetido = cuentaProductosObj.productos.find(
      (productoObj) => productoObj._id == id,
    );

    if (productoRepetido) {
      console.log("producto repetido", productoRepetido);
      console.log(productoRepetido.cantidad);
      productoRepetido.cantidad += 1;
      console.log("producto repetido + 1 cantidad", productoRepetido);
    } else {
      const producto: ProductoCuentaTipo = Object.assign(
        { cantidad: 1 },
        productos.find((p) => p._id == id),
      );
      console.log("no es repetido");
      cuentaProductosObj.productos.push(producto);
    }
    cuentaProductosObj.total = cuentaProductosObj.productos.reduce(
      (total, producto) => total + producto.precio * producto.cantidad,
      0,
    );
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

  const terminarCuenta = () => {
    const cuentaTerminada = Object.assign({}, cuenta);
    cuentaTerminada.fecha = new Date();
    insertarCuentaServidor(cuentaTerminada);
    ponerCuenta(cuentaVacia);
  };

  useEffect(() => {
    obtenerProductosServidor().then((ps) => {
      ponerProductos(ps);
    });
  }, []);

  return (
    <main className={styles["cobro-app"]}>
      <BusquedaProductos productos={productos} productoAccion={agregarProducto} />
      <CuentaCliente
        cuenta={cuenta}
        mandarCuenta={terminarCuenta}
        productoAccion={quitarProducto}
      />
    </main>
  );
}
