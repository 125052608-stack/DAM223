import * as usuariosRepo from '../repositories/usuariosRepository';

// Función para validar antes de aceptar datos
const validarDatosUsuario = ({ nombre, edad }) => {
    if (!nombre || nombre.trim().length < 2) {
        throw new Error('El nombre es obligatorio y debe tener al menos 2 caracteres.');
    }

    if (edad === undefined || edad === null || String(edad).trim() === '') {
        throw new Error('La edad es obligatoria.');
    }

    const edadNumerica = Number(edad);
    if (isNaN(edadNumerica) || !Number.isInteger(edadNumerica) || edadNumerica <= 0 || edadNumerica > 120) {
        throw new Error('La edad debe ser un número entero válido entre 1 y 120.');
    }
};

// Función para registrar usuarios
export const registrarUsuario = async (datos) => {
    validarDatosUsuario(datos);
    const regUsuario = {
        nombre: datos.nombre.trim(),
        edad: Number(datos.edad)
    };
    try {
        return await usuariosRepo.crearUsuario(regUsuario);
    } catch (error) {
        throw new Error(`Error al registrar usuario: ${error.message}`);
    }
};

// Función obtener usuarios
export const listarUsuarios = async () => {
    try {
        return await usuariosRepo.obtenerUsuarios();
    } catch (error) {
        throw new Error(`Error al cargar la lista de usuarios: ${error.message}`);
    }
};

// Función obtener usuario por ID
export const buscarUsuario = async (id) => {
    if (!id) throw new Error('ID de usuario inválido.');
    try {
        return await usuariosRepo.obtenerUsuarioPorId(id);
    } catch (error) {
        throw new Error(`Error al buscar usuario: ${error.message}`);
    }
};

// Función de actualizar usuario
export const actualizarUsuario = async (id, datos) => {
    if (!id) throw new Error('ID de usuario inválido.');
    validarDatosUsuario(datos);
    const usuarioLimpio = {
        nombre: datos.nombre.trim(),
        edad: Number(datos.edad)
    };
    try {
        const filasAfectadas = await usuariosRepo.actualizarUsuario(id, usuarioLimpio);
        if (filasAfectadas === 0) {
            throw new Error('No se encontró el usuario para actualizar.');
        }
        return true;
    } catch (error) {
        throw error;
    }
};

// Función para eliminar usuario
export const borrarUsuario = async (id) => {
    if (!id) throw new Error('ID de usuario inválido.');
    try {
        const filasAfectadas = await usuariosRepo.eliminarUsuario(id);
        if (filasAfectadas === 0) {
            throw new Error('El usuario no existe o ya fue eliminado.');
        }
        return true;
    } catch (error) {
        throw error;
    }
};