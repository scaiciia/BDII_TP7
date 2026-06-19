import { MongoClient } from "mongodb";

const url = 'mongodb://localhost:27017/';
const client = new MongoClient(url);
const dbName = 'laboratorio';

async function main() {
    await client.connect();
    console.log('Conexión éxitosa!');
    const db = client.db(dbName);
    const collection = db.collection('sensores');
    const insertManyResult = await collection.insertMany([
        {
            nombre: 'Sensor de humedad',
            tipo: 'Analogico',
            categoria: 'Sensor'
        },
        {
            nombre: 'Servo motor',
            grados: 180,
            categoria: 'Motor'
        },
        {
            nombre: 'LED RGB',
            categoria: 'Componente electrónico'
        }
    ]);

    console.log('Documentos insertados => ', insertManyResult);

    return 'Completado';
}

try {
    const result = await main();
    console.log(result);
} catch (error) {
    console.error('Error en la conexión: ', error);
} finally {
    await client.close();
}