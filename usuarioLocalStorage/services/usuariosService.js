import {guardarDatos,consultarDatos,eliminarDatos} from '../storage/localStorage';

const CLAVE_USUARIOS = 'usuarios';

// Función interna para validar nombre y edad antes de guardar o actualizar
const validarDatosUsuario = (nombre, edad) => {
    if (!nombre || nombre.trim() === '') {
        throw new Error('El nombre es obligatorio.');
    }

    if (edad === undefined || edad === null || String(edad).trim() === '') {
        throw new Error('La edad es obligatoria.');
    }

    const edadNumerica = Number(edad);
    if (isNaN(edadNumerica) || !Number.isInteger(edadNumerica) || edadNumerica <= 0 || edadNumerica > 120) {
        throw new Error('La edad debe ser un número entero válido entre 1 y 120.');
    }
};

// 1. Para ConsultaUsuariosScreen: Obtiene toda la lista de usuarios
export const obtenerUsuarios = async () => {
    const usuarios = await consultarDatos(CLAVE_USUARIOS);
    return usuarios || [];
};

// 2. Para DetalleUsuarioScreen y ActualizarUsuarioScreen: Busca un usuario por su ID
export const obtenerUsuarioPorId = async (id) => {
    const usuarios = await obtenerUsuarios();
    const usuario = usuarios.find((u) => String(u.id) === String(id));

    if (!usuario) {
        throw new Error('Usuario no encontrado.');
    }

    return usuario;
};

// 3. Para AltaUsuariosScreen: Valida, genera el ID automático y guarda el nuevo usuario
export const crearUsuario = async (nombre, edad) => {
    validarDatosUsuario(nombre, edad);
    const usuarios = await obtenerUsuarios();
    const nuevoUsuario = {
        id: Date.now().toString(), // ID único generado automáticamente
        nombre: nombre.trim(),
        edad: Number(edad),
    };

    const listaActualizada = [...usuarios, nuevoUsuario];
    await guardarDatos(CLAVE_USUARIOS, listaActualizada);

    return nuevoUsuario;
};

// 4. Para ActualizarUsuarioScreen: Valida y modifica los datos de un usuario existente
export const actualizarUsuario = async (id, nombre, edad) => {
    validarDatosUsuario(nombre, edad);

    const usuarios = await obtenerUsuarios();
    const indice = usuarios.findIndex((u) => String(u.id) === String(id));

    if (indice === -1) {
        throw new Error('No se encontró el usuario que intentas actualizar.');
    }

  // Verificar que el nuevo nombre no choque con otro usuario distinto
    const nombreDuplicado = usuarios.some(
        (u) =>
        String(u.id) !== String(id) &&
        u.nombre.trim().toLowerCase() === nombre.trim().toLowerCase()
    );
    if (nombreDuplicado) {
        throw new Error('Ya existe otro usuario con ese nombre.');
    }

    usuarios[indice] = {
        ...usuarios[indice],
        nombre: nombre.trim(),
        edad: Number(edad),
    };

    await guardarDatos(CLAVE_USUARIOS, usuarios);
    return usuarios[indice];
};

// 5. Para ConsultaUsuariosScreen o DetalleUsuarioScreen: Elimina un usuario por su ID
export const eliminarUsuario = async (id) => {
    const usuarios = await obtenerUsuarios();
    const listaFiltrada = usuarios.filter((u) => String(u.id) !== String(id));

    if (usuarios.length === listaFiltrada.length) {
        throw new Error('No se encontró el usuario a eliminar.');
    }

    await guardarDatos(CLAVE_USUARIOS, listaFiltrada);
    eliminarDatos(id);
    return true;
};