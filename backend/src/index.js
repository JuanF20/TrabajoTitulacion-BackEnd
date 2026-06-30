require('dotenv').config();

const express = require('express');

const cors = require('cors');

const path = require('path');

const app = express();

/* MIDDLEWARES */

app.use(cors());

app.use(express.json());

/* CARPETA PUBLICA PARA PDFs */

app.use(
    '/uploads',
    express.static(
        path.join(__dirname, '../uploads')
    )
);

/* RUTAS */

const usuariosRoutes =
require('./routes/usuarios.routes');

const practicasRoutes =
require('./routes/practicas.routes');

const empresasRoutes =
require('./routes/empresas.routes');

const estudiantesRoutes =
require('./routes/estudiantes.routes');

const horasRoutes =
require('./routes/horas.routes');

const reportesRoutes =
require('./routes/reportes.routes');

const dashboardRoutes =
require('./routes/dashboard.routes');

const cvRoutes =
require('./routes/cv.routes');

/* USAR RUTAS */

app.use(
    '/api/usuarios',
    usuariosRoutes
);

app.use(
    '/api/practicas',
    practicasRoutes
);

app.use(
    '/api/empresas',
    empresasRoutes
);

app.use(
    '/api/estudiantes',
    estudiantesRoutes
);

app.use(
    '/api/horas',
    horasRoutes
);

app.use(
    '/api/reportes',
    reportesRoutes
);

app.use(
    '/api/dashboard',
    dashboardRoutes
);

app.use(
    '/api/cv',
    cvRoutes
);

/* RUTA TEST */

app.get('/', (req, res) => {

    res.send('API funcionando correctamente 🚀');

});

/* PUERTO */

const PORT =
process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(
        `Servidor corriendo en puerto ${PORT}`
    );

});