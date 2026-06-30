const express = require('express');

const router = express.Router();

const verificarToken = require('../middlewares/auth.middleware');

const {
registrarEmpresa,
obtenerEmpresas,
actualizarEmpresa,
eliminarEmpresa,
guardarPerfilEmpresa,
obtenerPerfilEmpresa
} = require('../controllers/empresas.controller');

/* REGISTRAR EMPRESA */

router.post(
'/',
registrarEmpresa
);

/* GUARDAR PERFIL EMPRESA */

router.post(
'/perfil',
guardarPerfilEmpresa
);

/* OBTENER PERFIL EMPRESA */

router.get(
'/perfil/:id',
obtenerPerfilEmpresa
);

/* OBTENER EMPRESAS */

router.get(
'/',
verificarToken,
obtenerEmpresas
);

/* ACTUALIZAR EMPRESA */

router.put(
'/:id',
verificarToken,
actualizarEmpresa
);

/* ELIMINAR EMPRESA */

router.delete(
'/:id',
verificarToken,
eliminarEmpresa
);

module.exports = router;
