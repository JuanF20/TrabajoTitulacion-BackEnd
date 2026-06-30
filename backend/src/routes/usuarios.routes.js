const express = require('express');

const router = express.Router();

const verificarToken = require('../middlewares/auth.middleware');

const {
    registrarUsuario,
    loginUsuario
} = require('../controllers/usuarios.controller');

router.post('/registro', registrarUsuario);

router.post('/login', loginUsuario);

router.get('/perfil', verificarToken, (req, res) => {

    res.json({
        mensaje: 'Ruta protegida',
        usuario: req.usuario
    });

});

module.exports = router;