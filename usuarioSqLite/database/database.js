import * as SQLite from 'expo-sqlite';

// se guarda la base de datos en esta varibale, se inicia nula para la creacion
let dbInstance = null;

// inicializa la conexión única a la base de datos.
export const conexionBD = async () => {
    if (!dbInstance) {
        const db = await SQLite.openDatabaseAsync('usuarioSQLite.db');
        await db.execAsync(`
            CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            edad INTEGER NOT NULL);
            `);
        dbInstance = db;
    }
    return dbInstance;
};

// funcion para crear tablas 
export const iniciarBd = async () => {
    try {
        await conexionBD();        
        console.log('Base de datos inicializada correctamente');
        } catch (error) {
            console.error('Error al inicializar la base de datos:', error);
            throw error;
        }
};