const express = require('express');

const router = express.Router();

const verificarToken = require('../middlewares/auth.middleware');

const {
    registrarEstudiante,
    obtenerEstudiantes,
    obtenerPerfilEstudiante,
    actualizarEstudiante,
    eliminarEstudiante
} = require('../controllers/estudiantes.controller');

router.post(
    '/',
    verificarToken,
    registrarEstudiante
);

router.get(
    '/',
    verificarToken,
    obtenerEstudiantes
);

router.get(
    '/perfil/:usuario_id',
    verificarToken,
    obtenerPerfilEstudiante
);

router.put(
    '/:id',
    verificarToken,
    actualizarEstudiante
);

router.delete(
    '/:id',
    verificarToken,
    eliminarEstudiante
);

module.exports = router;