import { MongoClient } from 'mongodb';
import { ObjectId, type InsertOneResult } from 'mongodb';
const uri = 'mongodb://localhost:27017'

const cliente = new MongoClient(uri)
const baseDatos = 'negocio'

export async function conectarMongo() {
  try {
    await cliente.connect()
  } catch (e) {
    console.log(e)
  }
}

export async function cerrarMongo() {
  await cliente.close()
}

export async function insertar (coleccion: string, documento: any):Promise<string | null> {
  try {
    const bd = cliente.db(baseDatos)
    const col = bd.collection(coleccion)
    const resultado = await col.insertOne(documento)
    console.log(`Documento insertado con el ID: ${resultado.insertedId}`)
    return resultado.insertedId.toString()
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error)
    return null
  }  
}

export async function obtener<Type extends Object> (coleccion: string, filtro: any = undefined) {
  try {
    await cliente.connect();
    const bd = cliente.db(baseDatos);
    const col = bd.collection<Type>(coleccion)
    if (filtro) {
      const documento = await col.find(filtro).toArray();
      return documento
    } else {
      const documentosCursor = await col.find({});
      let documentos = await documentosCursor.toArray()
      documentos = documentos.map((doc: any) => {
        doc._id = doc._id.toString();
        return doc 
      })
      return documentos;
    }
  } catch (error) {
    console.log(error)
    throw error
  } 
}

export async function eliminar (coleccion: string, id: string | undefined) {
  try {
    await cliente.connect();
    const bd = cliente.db(baseDatos);
    const col = bd.collection(coleccion)
    console.log('eliminar', id)
    const productoEliminado = await col.deleteOne({_id: new ObjectId(id)});
    if (productoEliminado.deletedCount === 1) {
      console.log("Successfully deleted one document.");
    } else {
      console.log("No documents matched the query. Deleted 0 documents.");
    } 
  } catch (error) {
    return []
  } 
}
