const pool = require('../config/db');

const obtenerHorasPorEstudiante = async (req, res) => {

    try {

        const query = `
            SELECT 
                e.id,
                e.nombres,
                e.apellidos,
                COALESCE(SUM(h.horas), 0) AS total_horas
            FROM estudiantes e
            LEFT JOIN horas h
                ON e.id = h.estudiante_id
            GROUP BY e.id
            ORDER BY total_horas DESC
        `;

        const result = await pool.query(query);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al generar reporte'
        });

    }

};

const obtenerTotalesSistema = async (req, res) => {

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

        const horas = await pool.query(`
            SELECT COALESCE(SUM(horas), 0) FROM horas
        `);

        res.json({

            total_estudiantes:
                estudiantes.rows[0].count,

            total_empresas:
                empresas.rows[0].count,

            total_practicas:
                practicas.rows[0].count,

            total_horas:
                horas.rows[0].coalesce

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al generar estadísticas'
        });

    }

};

const obtenerPracticasPorEmpresa = async (req, res) => {

    try {

        const query = `
            SELECT
                emp.id,
                emp.nombre,
                COUNT(p.id) AS total_practicas
            FROM empresas emp
            LEFT JOIN practicas p
                ON emp.id = p.empresa_id
            GROUP BY emp.id
            ORDER BY total_practicas DESC
        `;

        const result = await pool.query(query);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al generar reporte'
        });

    }

};

const obtenerEstudiantesActivos = async (req, res) => {

    try {

        const query = `
            SELECT
                id,
                nombres,
                apellidos,
                correo,
                carrera
            FROM estudiantes
            ORDER BY id DESC
        `;

        const result = await pool.query(query);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al generar reporte'
        });

    }

};

module.exports = {
    obtenerHorasPorEstudiante,
    obtenerTotalesSistema,
    obtenerPracticasPorEmpresa,
    obtenerEstudiantesActivos
};