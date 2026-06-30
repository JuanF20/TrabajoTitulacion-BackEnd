const express = require('express');

const router = express.Router();

const verificarToken = require('../middlewares/auth.middleware');

const {
    registrarHoras,
    obtenerHoras,
    actualizarHoras,
    eliminarHoras
} = require('../controllers/horas.controller');

router.post(
    '/',
    verificarToken,
    registrarHoras
);

router.get(
    '/',
    verificarToken,
    obtenerHoras
);

router.put(
    '/:id',
    verificarToken,
    actualizarHoras
);

router.delete(
    '/:id',
    verificarToken,
    eliminarHoras
);

module.exports = router;