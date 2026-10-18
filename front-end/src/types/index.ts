import type { PointerEvent, ReactElement, RefObject } from "react";

export type Productos = Producto[]

export type Extras = Extra[]

export type ProductosCuentas = ProductoCuenta[]

type ID = string | undefined

export interface Extra {
  nombre: string,
  precio: number,
  costo?: number,
}

export type HTMLElements = HTMLDivElement | HTMLElement | HTMLInputElement | null

export interface Producto {
  _id: ID,
  nombre: string,
  precio: number,
  costo?: number,
  cantidad?: number,
  ingredientes?: Ingredientes,
  extras?: Extras,
}

export interface ProductoCuenta extends Producto {
  cantidad: number,
}

export interface ProductosProps {
  productoClick?: (p: Producto, elem?: RefObject<HTMLDivElement | null>) => void,
  componenteAcciones?: ReactElement //| ((e: PointerEvent) => void),
}

export interface Ingrediente {
  nombre: string,
  costo: number,
  cantidad: number,
  medida: string,
}

export type Ingredientes = Ingrediente[]

export interface Gasto {
  _id: ID,
  ingredientes: Ingredientes,
  costeTotal?: number,
  productoId: string,
  nombre?: string,
}

export interface GastoParam {
  ingredientes: Ingredientes,
  nombre?: string,
  productoId: ID,
}

export interface Cuenta {
  productos: ProductosCuentas,
  _id?: string,
  total: number,
  fecha: Date,
}

export type Cuentas = Cuenta[]

export type Gastos = Gasto[]