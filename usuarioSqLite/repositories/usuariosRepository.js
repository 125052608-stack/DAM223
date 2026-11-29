import { conexionBD } from '../database/database';

// Funcion Insertar usuarios
export const crearUsuario = async ({ nombre, edad }) => {
    const db = await conexionBD();
    const consulta = await db.runAsync(
        'INSERT INTO usuarios (nombre, edad) VALUES (?, ?);',
        [nombre, edad]
    );
    return consulta.lastInsertRowId;
};

// funcion obtener Usuarios
export const obtenerUsuarios = async () => {
    const db = await conexionBD();
    const rows = await db.getAllAsync(
        'SELECT * FROM usuarios ORDER BY id DESC;'
    );
    return rows;
};

// obtener usuario por id 
export const obtenerUsuarioPorId = async (id) => {
    const db = await conexionBD();
    const row = await db.getFirstAsync(
        'SELECT * FROM usuarios WHERE id = ?;',[id]
    );
    return row;
};

// funcion para actualizar datos
export const actualizarUsuario = async (id, { nombre, edad }) => {
    const db = await conexionBD();
    const consulta = await db.runAsync(
        'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?;',
        [nombre, edad, id]
    );
    return consulta.changes; // Devuelve 1 si se actualizó correctamente
};

// funcion para eliminar usuario
export const eliminarUsuario = async (id) => {
    const db = await conexionBD();
    const consulta = await db.runAsync(
        'DELETE FROM usuarios WHERE id = ?;',[id]
    );
    return consulta.changes;
};