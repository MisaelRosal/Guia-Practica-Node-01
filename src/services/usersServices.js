import {pool} from '../db.js'

// Importamos bcrypt para encriptar las contraseñas de los usuarios, generar hashes y comparar contraseñas
import bcrypt from 'bcrypt';

//OBTENER TODOS LOS USUARIOS
export const getAllUsers = async () => {
    //Ejecutamos consulta SQL
    const result = await pool.query('SELECT * FROM doc.usuarios');
    //Devolvemos los resultados
    return result.rows
};

//OBTENER USUARIOS POR GMAIL
export const getUserByEmail = async (email) =>{ 
    const result = await pool.query( 'SELECT * FROM doc.usuarios WHERE email = $1', [email]);
    return result.rows;
};

// OBTENER USUARIO POR NOMBRE
export const getByName = async (nombre) => {
    const buscar = `%${nombre}%`;
    const result = await pool.query('SELECT * FROM doc.usuarios WHERE nombre LIKE $1', [buscar]);
    return result.rows;
};

//CREAR UN NUEVO USUARIO
export const createUser = async (nombre, documento, carnet, email, contrasenia) => {
    
    // Validamos que todos los campos sean proporcionados
    /*if (!nombre || !documento || !carnet || !email || !contrasenia) {
        throw new Error('Todos los campos son obligatorios');
    }*/
    
    //Numero de SALT rounds (cost). 10 es un valor razonable para desarrollo, pero en producción podrías usar un valor más alto (p. ej. 12 o 14) para mayor seguridad, aunque aumentará el tiempo de hash.
    const SALT_ROUNDS = 10;

    //Generamos un SALT de bcrypt (hash salado eternamente)
    //bcrypt.genSaltSycn devuelve el salt de forma sincrona, mientras que bcrypt.genSalt devuelve una promesa (async)
    const salt = bcrypt.genSaltSync(SALT_ROUNDS);

    //Generamos el hash a partir de la contraseña y el salt
    const contraseniaHashed = bcrypt.hashSync(contrasenia, salt);

    // Validamos que el email tenga un formato correcto
    const query = `INSERT INTO doc.usuarios
                       (nombre, documento, carnet, email, contrasenia, bloqueado, ultimo_login, activo)
                 VALUES ($1, $2, $3, $4, $5, 'N', null, 'A') RETURNING *;`;
    
    // Ejecutamos la consulta SQL con los parámetros proporcionados
    const result = await pool.query(query, [nombre, documento, carnet, email, contraseniaHashed]);
    return result.rows[0];
};

//ACTUALIZAR USUARIO
export const updateUser = async (usuario) => {
    const query = `UPDATE doc.usuarios
                   SET nombre=$1, documento=$2, carnet=$3, email=$4, contrasenia=$5
                   WHERE id_usuario=$6
                   RETURNING *;`;
        const result = await pool.query(query, usuario);

    if (result.rowCount === 0) throw new Error('Usuario no encontrado');

    return result.rows[0];
};

// ELIMINAR USUARIO
export const deleteUser = async (id_usuario) => {
    const usuarioAEliminar = await pool.query('SELECT * FROM doc.usuarios WHERE id_usuario=$1', [id_usuario]);

    if (usuarioAEliminar.rowCount === 0) throw new Error('Usuario no encontrado');

    await pool.query('DELETE FROM doc.usuarios WHERE id_usuario=$1', [id_usuario]);

    return { message: 'Usuario eliminado correctamente', usuario: usuarioAEliminar.rows[0] };
}; 