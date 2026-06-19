import mongoose from "mongoose";

const url = 'mongodb://localhost:27017';
const dbName = 'laboratorio';

const componenteSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

const Componente = mongoose.model('componentes', componenteSchema);

async function main() {
    await mongoose.connect(`${url}/${dbName}`);
    console.log('Conexión éxitosa!');
    const insertResult = await Componente.insertOne({
        nombre: 'Motor DC',
        stock: 25
    });
    console.log('Documento insertado => ', insertResult);

    return 'Completado';
}

try {
    const result = await main();
    console.log(result);
} catch (error) {
    console.error('Error en la conexión: ', error);
} finally {
    await mongoose.connection.close();
}