import type { ProductosTipo } from "@/types";

const url = `http://${window.location.hostname}:3000/recibos`;
const headers = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

export async function insertarCuentaServidor(cuenta: {
  productos: ProductosTipo;
  total: number;
  fecha: Date;
}) {
  const peticion = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(cuenta),
  });
  if (peticion.ok) {
    return await peticion.json();
  }
  return Promise.reject();
}

export async function obtenerCuentasServidor() {
  try {
    const peticion = await fetch(url, {
      method: "GET",
      headers,
    });
    if (peticion.ok) {
      const cuentas = peticion.json();
      console.log(cuentas);
      return cuentas;
    }
  } catch (e) {
    console.log(e);
  }
}

export async function eliminarCuentaServidor(id: string) {
  if (!id && id === "") return;
  const peticion = await fetch(url, {
    method: "DELETE",
    headers,
    body: JSON.stringify({ id }),
  });
  if (peticion.ok) {
    return peticion.json();
  }
  return Promise.reject();
}
