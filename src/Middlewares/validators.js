//Importamos las funciones para generar validadores (body, params, etc) y el resultado de la validación
import e from 'express';
import { body, param, validationResult } from 'express-validator';

/*
   ----------------------------------------
   Helper: runValidations
   ----------------------------------------
   - Recibe un array de validaciones (p. ej. [body('...'), param('...')])
   - Ejecuta cada validación contra la solicitud (req)
   - Revisa validationsResult y, si hay errores, responde con status 400 y un JSON con los errores con formato estándar
   - Si no hay errores, llama a next() para continuar con el siguiente middleware o controlador
 */ 

   export const runValidations = (validations) => {
    //Devolvemos un middleware estandar (req, res, next)
    return async (req, res, next) => {
        //Iteramos sobre cada validación y la ejecutamos (run) contra req
        for (const validation of validations) {
            await validation.run(req);
        }

        //Obtenemos el resultado de las validaciones
        const errors = validationResult(req);

        //Si hay errores, continuamos con el siguiente middleware / controlador 
        if (errors.isEmpty()) {
            return next();
        }

        //Si hay errores, respondemos con status 400 y un JSON con la lista de errores
        return res.status(400).json({
            status: 'error',
            errors: errors.array()
        });
    }
};


/*   ---------------------------------------------------
   Validadores para crear un nuevo usuario (POST /users)
   ----------------------------------------------------
   - nombre: obligatorio, no vacio, trim()
   - email: obligatorio, formato correcto de email
   - contrasenia: obligatorio, mínimo 6 caracteres
   */

   export const createUserValidators = [
    //Validaciones para el campo 'nombre': quitar espacios al inicio y al final, y no permitir que esté vacío
    body('nombre')
        .trim()
        .notEmpty()
        .withMessage('El nombre es obligatorio'),
    //Validaciones para el campo 'email': quitar espacios al inicio y al final, y no permitir que esté vacío
    body('email')
        .trim()
        .notEmpty()
        .isEmail()
        .withMessage('El correo no tiene un formato válido'),
    //Validaciones para el campo 'contrasenia': quitar espacios al inicio y al final, y no permitir que esté vacío
    body('contrasenia')
        .trim()
        .notEmpty()
        .isLength({ min: 6 })
        .withMessage('La contraseña debe tener al menos 6 caracteres')

   ];
