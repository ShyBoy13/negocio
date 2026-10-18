import type { Producto, Productos } from "@/types";
//para borrar una base de datos:
  // deleteRequest.onsuccess/onerror tracks the result
  // let deleteRequest = indexedDB.deleteDatabase(name)

let resolvedor: (d: IDBDatabase) => void
  
const db:Promise<IDBDatabase> = new Promise((res) => {
  resolvedor = res
});


export const iniciarIDB = () => {
  if (!globalThis.indexedDB) {
    alert(
      "Su navegador no soporta una versión estable de indexedDB. Tal y como las características no serán validas",
    );
  } else {
    const openRequest = window.indexedDB.open("productos");

    openRequest.onupgradeneeded = function(event) {
      if (event.oldVersion === 0) {
          openRequest.result.createObjectStore('productos', {keyPath: '_id', autoIncrement: true});
      }
    }

    openRequest.onerror = function () {
      console.log('Error', openRequest.error)
      // Hacer algo con request.errorCode!
    }

    openRequest.onsuccess = function () {
      console.log('indexDB abierta')
      resolvedor(openRequest.result)
    }
  }
  return db
}

// dejamos abierta nuestra base de datos


export const agregarProductosIDB = async (p: Producto | Productos) => {
  console.log('Agregando: ', p)
  console.log(db)
  const IDB = await db
  console.log('si paso')
  const transaction = IDB.transaction('productos', 'readwrite')
  const productos = transaction.objectStore('productos')
  // retornar? let resultado
  if (Array.isArray(p)) {
    for (const producto of p) {
      productos.put(producto);
    }
  } else {
    productos.put(p)
  }

  transaction.oncomplete = () => {
      console.log("Todas las inserciones fueron exitosas");
  };

  transaction.onerror = () => {
      console.error("La transacción falló", transaction.error?.name);
  };
}

export const eliminarProductoIDB = async (id: string) => {
  const IDB = await db
  const transaction = IDB.transaction('productos', 'readwrite')
  const productos = transaction.objectStore('productos')
  // retornar? let resultado

  const peticion = productos.delete(id)
  // Hacer algo con request.result!
  peticion.onsuccess = () => {
    console.log('Producto eliminado', peticion.result)
  }
  
  peticion.onerror = () => {
    console.log('Error', peticion.error)
  }
} 

 export const obtenerProductosIDB = async ():Promise<Productos> => {
  const IDB = await db
  console.log('Obteniendo productos', IDB)
  const transaction = IDB.transaction('productos', 'readonly')
  const productosAlmacen = transaction.objectStore('productos')
  const productos = productosAlmacen.getAll()
  let resolvedor: (ps: Productos) => void
  const resultado: Promise<Productos> = new Promise((res) => {
    resolvedor = res
  })

  productos.onsuccess = () => {
    resolvedor(productos.result)
  }
  return resultado
}



/*
openRequest.onblocked = function() {
  // this event shouldn't trigger if we handle onversionchange correctly

  // it means that there's another open connection to the same database
  // and it wasn't closed after db.onversionchange triggered for it
};

openRequest.onupgradeneeded = function(event) {
  // triggers if the client had no database
  // ...perform initialization...
  let db = openRequest.result;

  switch(event.oldVersion) { // existing db version
    case 0:
      // version 0 means that the client had no database
      // perform initialization
      break
    case 1:
      // client had version 1
      // update
  }
  
}
*/