// Validación del entorno web (Requerimiento #8)
const verificarEntornoWeb = () => {
    if (typeof window === 'undefined' || !window.localStorage) {
        throw new Error('Esta aplicación debe ejecutarse exclusivamente en un navegador web.');
    }
    };
// Guarda o sobrescribe información bajo una clave específica
export const guardarDatos = async (clave, datos) => {
    try {
    verificarEntornoWeb();
    const datosEnTexto = JSON.stringify(datos);
    window.localStorage.setItem(clave, datosEnTexto);
    return true;
    } catch (error) {
    console.error(`Error al guardar en localStorage [${clave}]:`, error);
    throw error;
    }
};

// convierte informacion en objeto para ser usable JSON.parse()
export const consultarDatos = async (clave) => {
    try {
        verificarEntornoWeb();
        const dato = window.localStorage.getItem(clave);
        if (dato === null) {
            return null;
        }
        return JSON.parse(dato);
    } catch (error) {
        console.error(`Error al obtener de localStorage [${clave}]:`, error);
        throw error;
    }
};

// Elimina los datos de localstorage
export const eliminarDatos = async (clave) => {
    try {
        verificarEntornoWeb();
        window.localStorage.removeItem(clave);
        return true;
    } catch (error) {
        console.error(`Error al eliminar de localStorage [${clave}]:`, error);
        throw error;
    }
};