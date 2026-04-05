// Importamos express para crear el servidor y manejar las rutas
import express from 'express';

// Importamos el router de usuarios para manejar las rutas relacionadas con usuarios
import dotenv from 'dotenv';
dotenv.config();

// Importamos el router de usuarios para manejar las rutas relacionadas con usuarios
import usersRouter from './routes/users.js'

//Importamos el middleware de manejo de errores
import { errorHandler } from './middlewares/errorHandler.js';

// Creamos una instancia de express para configurar nuestro servidor
const app = express();

// Middleware para parsear el cuerpo de las solicitudes en formato JSON
app.use(express.json());

// Middleware para manejar errores de forma centralizada
app.use(errorHandler);

// Ruta de prueba para verificar que el servidor está funcionando correctamente
app.get('/', (req, res) => {
    res.send('El servidor esta funcionando correctamente')
});

// Usamos el router de usuarios para manejar las rutas que comienzan con /users
app.use('/users', usersRouter);

//Middleware de errores -> SIEMPRE va al final de todas las rutas, para capturar cualquier error que ocurra en las rutas anteriores
app.use(errorHandler);

// Iniciamos el servidor en el puerto definido en las variables de entorno 
// o en el puerto 3000 por defecto
app.listen(process.env.PORT || 3000, () => {
    console.log('Servidor corriendo en http://localhost:${process.env.PORT || 3000}');
});
