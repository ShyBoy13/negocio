import type { Extras, Ingredientes, Producto, Productos } from "../types";
import styles from './productos-gestion.module.scss'
import { insertarProductoServidor, eliminarProductoServidor, obtenerProductosServidor } from "@/api/productos";
import { Ingrediente, Gestion } from "@/components/productosLista";
import { use, useEffect, useRef, useState, type PointerEvent, type ReactElement, type RefObject } from "react";


const ProductoFormulario = ({agregarProductoSv}: {agregarProductoSv: (ings: Ingredientes, nombre: string, precio: number, extras: Extras) => void}) => {

  const [ingredientes, ponerIngredientes] = useState<Ingredientes>([])
  const [extras, ponerExtras] = useState<Extras>([])

  const botonAgregarProductoRef = useRef<HTMLInputElement>(null)
  const botonAgregarIgredienteRef = useRef<HTMLInputElement>(null)
  const botonAgregarExtraRef = useRef<HTMLInputElement>(null)

  const nombreProductoEntrada = useRef<HTMLInputElement>(null)
  const precioProductoRef = useRef<HTMLInputElement>(null)

  const agregarProductoRef = useRef<HTMLFormElement>(null)
  const agregarIngredientesRef = useRef<HTMLFormElement>(null)
  const agregarExtraRef = useRef<HTMLFormElement>(null)

  const agregarProducto = (e: React.MouseEvent<HTMLDivElement> | React.ChangeEvent<HTMLDivElement> ) => {
    e.preventDefault()
    // CODIGO MEJORABLE 
    // Cambiar los formularios por elementos normales y buscar los eementos por el "name"
    // Ver si hay una mejor forma de hacer la verificacion de los inputs
    // Cambiar el 'precio' de los ingredientes por COSTO
    const agregarIngredientesForm = agregarIngredientesRef.current
    const agregarProductoForm = agregarProductoRef.current
    const precioProductoElem = precioProductoRef.current
    const agregarExtraForm = agregarExtraRef.current

    if (e.target instanceof HTMLInputElement && agregarIngredientesForm && agregarProductoForm && agregarExtraForm &&precioProductoElem ) {
      const elementosGastoFormulario = agregarIngredientesForm.elements
      const elementosProductoForm = agregarProductoForm.elements
      const precioProducto = parseFloat(precioProductoElem.value)

      const nombreProducto = (elementosProductoForm.namedItem('nombre-producto') as HTMLInputElement).value


      if (botonAgregarProductoRef.current) {
        if (nombreProducto && precioProducto ) {
          botonAgregarProductoRef.current.disabled = false
        } else {
          botonAgregarProductoRef.current.disabled = true
        }
      }
      
      if (botonAgregarIgredienteRef.current) {
        if (agregarIngredientesForm.checkValidity()) {
          botonAgregarIgredienteRef.current.disabled = false
        } else {
          botonAgregarIgredienteRef.current.disabled = true 
        }
      }
      
      if (botonAgregarExtraRef.current) {
        if (agregarExtraForm.checkValidity()) {
          botonAgregarExtraRef.current.disabled = false
        } else {
          botonAgregarExtraRef.current.disabled = true 
        }
      }

      if (e.target === botonAgregarProductoRef.current && nombreProducto !== '' && precioProducto && confirm('Esta seguro de agregar el producto: ' + nombreProducto)) {
        //Cambiar para que use un producto de parametro
        //O hacer una funcion en alguna parte que genere el objeto de un producto
        agregarProductoSv(ingredientes, nombreProducto, precioProducto, extras)
      } else if (e.target === botonAgregarIgredienteRef.current && agregarIngredientesForm.checkValidity()) {
        console.log('Nuevo ingrediente')
        const nombre = elementosGastoFormulario.namedItem('nombre-ingrediente') as HTMLInputElement
        const costo =  elementosGastoFormulario.namedItem('costo-ingrediente') as HTMLInputElement
        const cantidad =  elementosGastoFormulario.namedItem('cantidad-ingrediente') as HTMLInputElement
        const medida =  elementosGastoFormulario.namedItem('medida-ingrediente') as HTMLInputElement
        console.log(costo.value)
        const entradas = [nombre, costo, cantidad, medida]

        console.log('entradas', entradas)
        ponerIngredientes(ingredientes.concat({
          nombre: nombre.value,
          costo: parseFloat(costo.value),
          cantidad: parseFloat(cantidad.value),
          medida: medida.value,
        }))

        entradas.forEach(entrada => {
          entrada.value = entrada.defaultValue
        })
        botonAgregarIgredienteRef.current.disabled = true 
      } else if ( e.target === botonAgregarExtraRef.current && agregarExtraForm.checkValidity()) {
        const nombre = agregarExtraForm.querySelector<HTMLInputElement>('[name="nombre-extra"]')
        const precio = agregarExtraForm.querySelector<HTMLInputElement>('[name="precio-extra"]')
        const costo = agregarExtraForm.querySelector<HTMLInputElement>('[name="costo-extra"]')

        console.log(nombre, precio, costo)
        if (nombre && precio && costo) {
          ponerExtras(extras.concat({
            nombre: nombre.value,
            costo: parseFloat(costo.value),
            precio: parseFloat(precio.value),
          }))
        }

        
      }
    }
  }

  useEffect(() => {
    console.log('Ingredientes', ingredientes)
  }, [ingredientes])

  return (
    <section className={styles['agregar-producto-contenedor']}>
      <div className={styles['formulario-producto']} onClick={agregarProducto} onChange={agregarProducto}>
        <form className={styles['agregar-producto']} ref={agregarProductoRef}>
          <input className={styles['nombre']} name="nombre-producto" ref={nombreProductoEntrada} required type="text" placeholder='Nombre'/>
          <input className={styles['precio']} name="precio-producto" ref={precioProductoRef} type="number" placeholder='Precio'/>
          <input className={styles['aceptar']} ref={botonAgregarProductoRef} name="agregar-producto" type="submit" disabled value="Agregar Producto" />
        </form>   
        <form className={styles['agregar-ingredientes']} ref={agregarIngredientesRef} >
          <input className={styles['nombre']} required type="text" name="nombre-ingrediente" placeholder="Nombre"/>
          <input className={styles['costo']} required type="number" name="costo-ingrediente" min='0' step='0.01' placeholder="Costo"/>
          <input className={styles['cantidad']} required type="number" name="cantidad-ingrediente" placeholder="Cantidad"/>
          <input className={styles['medida']} required type="text" name="medida-ingrediente" placeholder="Medida"/>
          <input id={styles['boton-agregar-ingrediente']} ref={botonAgregarIgredienteRef} disabled type="button" value="Agregar un ingrediente"/>
          <output className={styles['ingredientes-formulario']}>{ingredientes.map((ingrediente, i) => <Ingrediente key={i} ingrediente={ingrediente} />)}</output>
        </form>
        <form className={styles['agregar-extras']} ref={agregarExtraRef} >
          <input className={styles['nombre']} required type="text" name="nombre-extra" placeholder="Nombre"/>
          <input className={styles['precio']} required type="number" name="precio-extra" min='0' step='0.01' placeholder="Precio"/>
          <input className={styles['costo']} required type="number" name="costo-extra" placeholder="Costo"/>
          <input id={styles['boton-agregar-extra']} ref={botonAgregarExtraRef} disabled type="button" value="Agregar un extra"/>
          <output>{extras.map((e, i) => <p key={i}>{e.nombre}</p>)}</output>
        </form>
      </div>
    </section>
  )
}

export default function GestionPag () {
  const [productos, ponerProductos] = useState<Productos>([])

  const eliminarProducto1 = (e: React.MouseEvent<HTMLElement>) => {
    const productoId = e.target instanceof HTMLButtonElement && e.target.parentElement?.id
    if ( productoId )
    eliminarProductoServidor(productoId)
    ponerProductos(productos.filter((p) => (p._id !== productoId) ))
  }

  const agregarProductoSv = async (ingredientes: Ingredientes, nombre: string, precio: number = 0, extras: Extras)  => {
    const producto:Producto = {
      _id: undefined,
      ingredientes,
      nombre,
      precio,
      extras,
    }
    const productoId = await insertarProductoServidor(producto) 
    if (productoId) {
      producto._id = productoId
      ponerProductos(productos.concat(producto))
      console.log(producto)
    }
  }

  const verIngredientes = (_: Producto, elem: RefObject<HTMLElement> ) => {
    console.log(elem)
    //elem.current.classList.toggle(styles['expandir'])
  }

  useEffect(() => {
    obtenerProductosServidor().then(ponerProductos)
  }, [])
  return (
    <main id={styles.main}>
      <ProductoFormulario agregarProductoSv={agregarProductoSv} />
      <section className={styles['productos-contenedor']}>
        <article className={styles['cabecera']}>
          <div className={styles['nombre']}>Nombre</div>
          <div className={styles['precio']}>Precio</div>
        </article>
        <Gestion productos={productos} props={{productoClick: verIngredientes, componenteAcciones: <button className={styles['boton']} onClick={eliminarProducto1}>x</button>}}/>
      </section>
    </main>
  )
}