export type ProductosTipo = ProductoTipo[];

export type ExtrasTipo = ExtraTipo[];

export type ProductosCuentasTipo = ProductoCuentaTipo[];

type ID = string | undefined;

export interface ExtraTipo {
  nombre: string;
  precio: number;
  costo?: number;
}

export type HTMLElements = HTMLDivElement | HTMLElement | HTMLInputElement | null;

export interface ProductoTipo {
  _id: ID;
  nombre: string;
  precio: number;
  categoria: string;
  ingredientes: IngredientesTipo;
  extras: ExtrasTipo;
  costo?: number;
  cantidad?: number;
}

export interface ProductoCuentaTipo extends ProductoTipo {
  cantidad: number;
}

export interface IngredienteTipo {
  nombre: string;
  costo: number;
  cantidad: number;
  medida: string;
}

export type IngredientesTipo = IngredienteTipo[];

export interface Gasto {
  _id: ID;
  ingredientes: IngredientesTipo;
  costeTotal?: number;
  productoId: string;
  nombre?: string;
}

export interface GastoParam {
  ingredientes: IngredientesTipo;
  nombre?: string;
  productoId: ID;
}

export interface CuentaTipo {
  productos: ProductosCuentasTipo;
  _id?: string;
  total: number;
  fecha: Date;
}

export type CuentasTipo = CuentaTipo[];

export type GastosTipo = Gasto[];
