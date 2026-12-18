export type Productos = Producto[];

export type Extras = Extra[];

export type ProductosCuentas = ProductoCuenta[];

type ID = string | undefined;
type Costo = number;

export interface Extra {
  nombre: string;
  precio: number;
  costo: Costo;
}

export interface Producto {
  _id: ID;
  nombre: string;
  categoria: string;
  precio: number;
  costo?: Costo;
  cantidad?: number;
  ingredientes?: Ingredientes;
  extras?: Extras;
}

export interface ProductoCuenta extends Producto {
  cantidad: number;
}

export interface Ingrediente {
  nombre: string;
  costo: Costo;
  cantidad: number;
  medida: string;
}

export type Ingredientes = Ingrediente[];

export interface Gasto {
  _id: ID;
  ingredientes: Ingredientes;
  costeTotal?: number;
  productoId: string;
  nombre?: string;
}

export interface GastoParam {
  ingredientes: Ingredientes;
  nombre?: string;
  productoId: ID;
}

export type Gastos = Gasto[];

export interface Cuenta {
  productos: ProductosCuentas;
  _id?: string;
  total: number;
  fecha: Date;
}

export type Cuentas = Cuenta[];

