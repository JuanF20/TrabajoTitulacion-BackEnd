const express = require('express');

const router = express.Router();

const verificarToken = require('../middlewares/auth.middleware');

const {
    obtenerHorasPorEstudiante,
    obtenerTotalesSistema,
    obtenerPracticasPorEmpresa,
    obtenerEstudiantesActivos
} = require('../controllers/reportes.controller');

router.get(
    '/horas-estudiantes',
    verificarToken,
    obtenerHorasPorEstudiante
);

router.get(
    '/totales',
    verificarToken,
    obtenerTotalesSistema
);

router.get(
    '/practicas-empresa',
    verificarToken,
    obtenerPracticasPorEmpresa
);

router.get(
    '/estudiantes-activos',
    verificarToken,
    obtenerEstudiantesActivos
);

module.exports = router;