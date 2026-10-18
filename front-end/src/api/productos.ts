import type { Producto, Productos } from "@/types"

const url = `http://${window.location.hostname}:3000/productos`;

export async function obtenerProductosServidor(): Promise<Productos> {
  console.log(url)
  try {
    const respuesta = await fetch(url, {
        method: 'GET',
        headers: {
            Accept: 'application/json',
        }
    })
    if (respuesta.ok) {
      return await respuesta.json()
    }
  } catch (e) {
    console.log(e)
  }
  return []
}

export async function insertarProductoServidor(producto: Producto): Promise<string> {
  const respuesta = await fetch(url, {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
      },
      body: JSON.stringify(producto)
  })
  if (respuesta.ok) {

    return await respuesta.json()
  }
  return Promise.reject()
}

export async function eliminarProductoServidor (id: string): Promise<string> {
  const respuesta = await fetch(url, {
      method: 'DELETE',
      headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
      },
      body: JSON.stringify({id})
  })
  if (respuesta.ok) {
    return await respuesta.json()
  }
  return Promise.reject()
}