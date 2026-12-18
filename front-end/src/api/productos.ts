import type { ProductoTipo, ProductosTipo } from "@/types";

const url = `http://${window.location.hostname}:3000/productos`;

export async function obtenerProductosServidor(): Promise<ProductosTipo> {
  console.log(url);
  try {
    const respuesta = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });
    if (respuesta.ok) {
      return await respuesta.json();
    }
  } catch (e) {
    console.log(e);
  }
  return [];
}

export async function insertarProductoServidor(producto: ProductoTipo): Promise<{ id: string }> {
  console.log(producto);
  producto.categoria = producto.categoria.toLowerCase();
  producto.nombre = producto.nombre.toLowerCase();
  const respuesta = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(producto),
  });
  if (respuesta.ok) {
    return await respuesta.json();
  }
  return Promise.reject();
}

export async function eliminarProductoServidor(id: string): Promise<string> {
  const respuesta = await fetch(url, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ id }),
  });
  if (respuesta.ok) {
    return await respuesta.json();
  }
  return Promise.reject();
}
