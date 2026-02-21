const { Client } = require('pg');

async function createDatabase() {
    // Nos conectamos a la base de datos por defecto 'postgres' para poder crear la nueva
    const client = new Client({
        user: 'postgres',
        password: '2007',
        host: 'localhost',
        port: 5432,
        database: 'postgres', // Base de datos administrativa por defecto
    });

    try {
        await client.connect();
        console.log('Conectado a PostgreSQL...');

        // Verificamos si la base de datos ya existe
        const res = await client.query("SELECT datname FROM pg_database WHERE datname = 'todoapp'");

        if (res.rowCount === 0) {
            console.log('Creando base de datos "todoapp"...');
            await client.query('CREATE DATABASE todoapp');
            console.log('¡Base de datos "todoapp" creada exitosamente!');
        } else {
            console.log('La base de datos "todoapp" ya existe. No es necesario crearla.');
        }
    } catch (err) {
        console.error('Error al conectarse o crear la base de datos:', err);
    } finally {
        await client.end();
    }
}

createDatabase();
