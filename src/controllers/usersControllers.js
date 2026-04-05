import * as userService from '../services/usersServices.js';

//Importamos los metodos que definimos en services/usersServices.js
// OBTENER TODOS LOS USUARIOS
export const getObtenerTodosLosUsuarios = async (req, res, next) => {
    try {
        //Ejecutamos consulta SQL
        const result = await userService.getAllUsers();
        //Devolvemos los resultados en formato JSON
        res.json(result);
    } catch (err) {
        //Si ocurre un error, pasamos el error al siguiente middleware de manejo de errores
        return next(err);
    }
};

// OBTENER USUARIO POR EMAIL
export const getObtenerPorEmail = async (req, res, next) => {
    try {
        const result = await userService.getUserByEmail(req.params.email);
        res.json(result);
    } catch (err) {
        return next(err);
    }
};

// OBTENER USUARIO POR NOMBRE
export const getBuscarPorNombre = async (req, res, next) => {
    try{
        const result = await userService.getByName(req.params.nombre);
        res.json(result);
    }catch (erro){
        return next(err);
    }
};

// CREAR UN NUEVO USUARIO
export const postCrearUsuario = async (req, res, next) => {
    try{
        const { nombre, documento, carnet, email, contrasenia } = req.body;
        const result = await userService.createUser(nombre, documento, carnet, email, contrasenia);
        res.status(201).json(result);
    }catch (err){
        return next(err);
    }
};

// ACTUALIZAR USUARIO
export const putActualizarUsuario = async (req, res, next) => {
    try{
        const { id_usuario, nombre, documento, carnet, email, contrasenia } = req.body;
        const result = await userService.updateUser([id_usuario, nombre, documento, carnet, email, contrasenia]);
        res.json(result);
    }catch (err){
        return next(err);
    }
};

// ELIMINAR USUARIO
export const deleteEliminarUsuario = async (req, res, next) => {
    try{
        const result = await userService.deleteUser(req.params.id_usuario);
        res.status(200).json(result);
    }catch (err){
        return next(err);
    }
};