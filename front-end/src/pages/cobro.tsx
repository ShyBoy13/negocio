"use client";
import { use, useEffect, useRef, useState } from "react";
import { BusquedaCuenta, Cobro } from "@/components/productosLista";
import { insertarCuentaServidor } from "@/api/cuentas";
import styles from "./cobro.module.scss";

import type { Cuenta, Producto, ProductoCuenta, Productos } from "@/types/index.ts";

export const BuscarProductos = ({
  productosLista,
  actualizarCuentaProductos,
}: {
  productosLista: Productos;
  actualizarCuentaProductos: (p: Producto) => void;
}) => {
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
      </div>
      <BusquedaCuenta
        productos={productosLista}
        busqueda={busqueda}
        props={{ productoClick: actualizarCuentaProductos }}
      />
    </section>
  );
};

const CuentaCliente = ({
  cuenta,
  mandarCuenta,
  eliminarProducto,
}: {
  cuenta: Cuenta;
  mandarCuenta: () => void;
  eliminarProducto: (productoId: string, quitarTodo?: boolean) => void;
}) => {
  const [pago, ponerPago] = useState(0);

  //const cambioRef = useRef<HTMLOutputElement>(null)
  const pagoDolarRef = useRef<HTMLInputElement>(null);
  const valorDolarRef = useRef<HTMLInputElement>(null);
  const pagoRef = useRef<HTMLInputElement>(null);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePointerDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    const productoElem =
      e.target instanceof HTMLButtonElement && e.target.closest<HTMLElement>("[data-id]");
    if (productoElem) {
      timer.current = setTimeout(() => {
        if (productoElem.dataset.id) {
          eliminarProducto(productoElem.dataset.id, true);
        }
      }, 800);
    }
  };

  const handlePointerUp = () => {
    if (timer.current) clearTimeout(timer.current);
  };

  const handlePointerLeave = () => {
    if (timer.current) clearTimeout(timer.current);
  };

  const aceptarCuenta = () => {
    if (confirm("La cuenta es correcta?")) mandarCuenta();
  };

  const quitarProducto = (e: React.MouseEvent<HTMLButtonElement>) => {
    const productoElem =
      e.target instanceof HTMLButtonElement && e.target.closest<HTMLElement>("[data-id]");
    if (productoElem && productoElem.dataset.id) {
      eliminarProducto(productoElem.dataset.id);
    } else {
      console.error("No se pudo encontrar el producto a eliminar");
    }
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
        <Cobro
          productos={cuenta.productos}
          props={{
            componenteAcciones: (
              <button
                onClick={quitarProducto}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerLeave}
                id="producto-cuenta-quitar"
                className={styles["producto-cuenta-quitar"]}
              >
                —
              </button>
            ),
          }}
        />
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

export default function CobroPag({
  productosLista,
}: {
  productosLista: Productos | Promise<Productos>;
}) {
  const cuentaVacia = { productos: [], fecha: new Date(), total: 0 };
  const [cuentaProductos, ponerCuentaProductos] = useState<Cuenta>(cuentaVacia);
  const productos = Array.isArray(productosLista) ? productosLista : use(productosLista);

  const agregarProducto = (p: Producto) => {
    const cuentaProductosObj = Object.assign({}, cuentaProductos);
    const productoRepetido = cuentaProductosObj.productos.find(
      (productoObj) => productoObj._id == p?._id,
    );

    if (productoRepetido) {
      console.log("producto repetido", productoRepetido);
      console.log(productoRepetido.cantidad);
      productoRepetido.cantidad += 1;
      console.log("producto repetido + 1 cantidad", productoRepetido);
    } else {
      const producto: ProductoCuenta = Object.assign({ cantidad: 1 }, p);
      console.log("no es repetido", p);
      cuentaProductosObj.productos.push(producto);
    }
    cuentaProductosObj.total = cuentaProductosObj.productos.reduce(
      (total, producto) => total + producto.precio * producto.cantidad,
      0,
    );
    ponerCuentaProductos(cuentaProductosObj);
  };

  const quitarUnProducto = (productoId: string, quitarTodo?: boolean) => {
    const cuentaProductosObj = Object.assign({}, cuentaProductos);
    const producto = cuentaProductos.productos.find((p) => p._id === productoId);
    if (producto) {
      if (quitarTodo) producto.cantidad = 0;
      if (producto.cantidad > 1) {
        producto.cantidad -= 1;
      } else {
        cuentaProductosObj.productos = cuentaProductos.productos.filter(
          (producto) => producto._id !== productoId,
        );
      }
      cuentaProductosObj.total = cuentaProductosObj.productos.reduce(
        (total, producto) => total + producto.precio * producto.cantidad,
        0,
      );
      ponerCuentaProductos(cuentaProductosObj);
    }
  };

  const terminarCuenta = () => {
    const cuenta = Object.assign({}, cuentaProductos);
    cuenta.fecha = new Date();
    insertarCuentaServidor(cuentaProductos);
    ponerCuentaProductos(cuentaVacia);
  };

  useEffect(() => {
    console.log("Productos: ", productosLista);
    console.log("Cuenta actualizada:", cuentaProductos);
  }, [cuentaProductos, productosLista]);

  return (
    <main className={styles["cobro-app"]}>
      <BuscarProductos productosLista={productos} actualizarCuentaProductos={agregarProducto} />
      <CuentaCliente
        cuenta={cuentaProductos}
        mandarCuenta={terminarCuenta}
        eliminarProducto={quitarUnProducto}
      />
    </main>
  );
}
