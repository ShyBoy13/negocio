import type { Productos, Producto, Cuentas } from "./types/index.ts";
import { insertar, eliminar, obtener } from "./db.ts";

export async function obtenerCuentasServidor() {
  const cuentas = await obtener<Cuentas>("cuentas");
  if (cuentas) return cuentas;
  return [];
}

export async function insertarCuentaServidor(cuenta: {
  productos: Productos;
  total: number;
  fecha: Date;
}): Promise<string | null> {
  //hacer que cuando se guarde una cuenta en productos solo guarde el id de cada producto y no el producto entero
  return await insertar("cuentas", cuenta);
}

export async function eliminarCuentaServidor(id: string) {
  if (!id && id === "") return;
  await eliminar("cuentas", id);
}

export async function obtenerProductosServidor() {
  const productos = await obtener<Productos>("productos");
  if (productos) return productos;
}

export async function crearProductoServidor(producto: Producto) {
  let costo;
  if (producto.ingredientes && producto.ingredientes.length > 0) {
    costo = producto.ingredientes.reduce((total, ing) => {
      return total + ing.costo;
    }, 0);
  }

  const productoNuevo = {
    nombre: producto.nombre.trim(),
    precio: producto.precio,
    extras: producto.extras,
    categoria: producto.categoria.trim(),
    ingredientes: producto.ingredientes,
    costo,
  };

  const resultado = await insertar("productos", productoNuevo);
  return resultado;
}

export async function eliminarProductoServidor(id: string) {
  if (!id && id === "") return;
  await eliminar("productos", id);
}
