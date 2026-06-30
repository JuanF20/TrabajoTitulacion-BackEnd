const pool = require('../config/db');

const obtenerDashboard = async (req, res) => {

    try {

        const estudiantes = await pool.query(`
            SELECT COUNT(*) FROM estudiantes
        `);

        const empresas = await pool.query(`
            SELECT COUNT(*) FROM empresas
        `);

        const practicas = await pool.query(`
            SELECT COUNT(*) FROM practicas
        `);

        res.json({

            totalEstudiantes:
                estudiantes.rows[0].count,

            totalEmpresas:
                empresas.rows[0].count,

            totalPracticas:
                practicas.rows[0].count,

            totalHoras: 0

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error dashboard'
        });

    }

};

module.exports = {
    obtenerDashboard
};