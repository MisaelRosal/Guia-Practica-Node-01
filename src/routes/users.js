//Importamos Router de express para crear un conjunto de rutas relacionadas con usuarios
import { Router } from 'express';

// Importamos los controladores que defimos en services/userServices.js
import * as userController from '../controllers/usersControllers.js';

//Importamos los validadores para crear un nuevo usuario
import { createUserValidators, runValidations } from '../Middlewares/validators.js';

//Creamos una instancia de Router
const router = Router(); 

//Ruta para obtener todos los usuarios (GET/ users)
router.get('/', userController.getObtenerTodosLosUsuarios);

//Ruta para obtener un usuario por email (GET/ users/buscarPorEmail/:email)
router.get('/buscarPorEmail/:email', userController.getObtenerPorEmail);

//Ruta para obtener un usuario por nombre (GET/ users/buscarPorNombre/:nombre)
router.get('/buscarPorNombre/:nombre', userController.getBuscarPorNombre);

//Ruta para crear un nuevo usuario (POST/ users)
router.post('/', runValidations(createUserValidators), userController.postCrearUsuario);

//Ruta para actualizar un usuario (PUT/ users/:id_usuario)
router.put('/', userController.putActualizarUsuario);

//Ruta para eliminar un usuario (DELETE/ users/:id_usuario)
router.delete('/:id_usuario', userController.deleteEliminarUsuario);

//Exportamos el router para usarlo en app.js
export default router;