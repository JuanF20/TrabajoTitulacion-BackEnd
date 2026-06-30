const express = require('express');

const router = express.Router();

const verificarToken =
require('../middlewares/auth.middleware');

const upload =
require('../middlewares/upload.middleware');

const {
    subirCV
} = require('../controllers/cv.controller');

router.post(

    '/subir',

    verificarToken,

    upload.single('cv'),

    subirCV

);

module.exports = router;