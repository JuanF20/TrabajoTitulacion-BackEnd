const express = require('express');

const router = express.Router();

const verificarToken = require('../middlewares/auth.middleware');

const {
    registrarPractica,
    obtenerPracticas,
    actualizarPractica,
    eliminarPractica
} = require('../controllers/practicas.controller');

router.post(
    '/',
    verificarToken,
    registrarPractica
);

router.get(
    '/',
    verificarToken,
    obtenerPracticas
);

router.put(
    '/:id',
    verificarToken,
    actualizarPractica
);

router.delete(
    '/:id',
    verificarToken,
    eliminarPractica
);

module.exports = router;