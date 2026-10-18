import express, { type Express, type Request, type Response, type NextFunction, response } from 'express'
import cors from 'cors'

import { obtenerProductosServidor, crearProductoServidor, eliminarProductoServidor, insertarCuentaServidor, obtenerCuentasServidor, eliminarCuentaServidor } from './acciones.ts';
import bodyParser from 'body-parser';
import { cerrarMongo, conectarMongo } from './db.ts';

const app: Express = express();
const puerto = 3000;
let apagandoServidor =  false;

const corsOptions = {
  origin: '*',
  methods: ['DELETE', 'PUT', 'POST', 'GET']
}

await conectarMongo()

const server = app.listen(puerto, () => {
  console.log('Iniciado servidor en el puerto:', puerto)
});

app.use(cors(corsOptions))
app.use(bodyParser.json())
app.use((req: Request, res: Response, next: NextFunction) => {
  // .. some logic here .. like any other middleware
  if (apagandoServidor) {
    res.setHeader('Connection', "close");
    res.send(503);
  }
  console.log(new Date().toLocaleString(), req.method, req.url, req.ip)
  next();
});


app.get('/productos', (_, res: Response) => {
  obtenerProductosServidor()
    .then((productos) => {
      if (productos) res.json(productos)
    })
});

app.post('/productos', async (pet, res) => {
  console.log(pet.body)
  let productoId = await crearProductoServidor(pet.body)
  res.json({id: productoId})
})

app.delete('/productos', (pet) => {
  console.log('DELETE body', pet.body)
  eliminarProductoServidor(pet.body.id)
})

app.get('/recibos', (_, res: Response) => {
  obtenerCuentasServidor()
    .then((cuentas) => {
      console.log('cuentas', cuentas)
      res.json(cuentas)
    })
})

app.post('/recibos', (pet:Request, res: Response) => {
  insertarCuentaServidor(pet.body)
    .then((id: string | null ) => {
      if (id) res.json({id})
    })
})

app.delete('/recibos', (pet:Request) => {
  console.log(pet.body)
  eliminarCuentaServidor(pet.body.id) 
})



process.on('SIGINT', apagarServidor)
process.on('SIGTERM', apagarServidor)

async function apagarServidor() {
  console.log("Cerrando servidor...");
  apagandoServidor = true
  server.close(async () => {
    await cerrarMongo()
    console.log("Conexión de MongoDB cerrada");
    process.exit(0);
  });
}

/*
export async function crearProductoServidor(producto:FormData) {
  const productoNuevo = {
    nombre: producto.get('nombre'),
    precio: producto.get('precio'),
  }
  await insertar('negocio', 'productos', productoNuevo)
  revalidatePath('/productos')
}
*/


