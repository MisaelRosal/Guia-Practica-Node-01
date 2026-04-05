// ===================================================
// Middleware centralizado para el manejo de errores
// ===================================================

export const errorHandler = (err, req, res, next) => {
    console.error(err); // Log del error para depuración

    // Si el error tiene un status, lo usamos, sino usamos 500 (Server Error)
    const statusCode = err.status || 500;

    //Si el error tiene un mensaje definido, lo usamos, sino usamos un mensaje genérico
    const message = err.message || 'Error interno del servidor';

    //Respondemos con un json uniforme para los errores
    res.status(statusCode).json({
        status: 'error',
        message: message
    });
};

