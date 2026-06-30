const pool = require('../config/db');

const registrarHoras = async (req, res) => {

    try {

        const {
            estudiante_id,
            fecha,
            horas,
            actividad,
            observaciones
        } = req.body;

        const query = `
            INSERT INTO horas
            (
                estudiante_id,
                fecha,
                horas,
                actividad,
                observaciones
            )
            VALUES($1, $2, $3, $4, $5)
            RETURNING *
        `;

        const values = [
            estudiante_id,
            fecha,
            horas,
            actividad,
            observaciones
        ];

        const result = await pool.query(query, values);

        res.json({
            mensaje: 'Horas registradas correctamente',
            registro: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al registrar horas'
        });

    }

};

const obtenerHoras = async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT * FROM horas
            ORDER BY id DESC
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al obtener horas'
        });

    }

};

const actualizarHoras = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            estudiante_id,
            fecha,
            horas,
            actividad,
            observaciones
        } = req.body;

        const query = `
            UPDATE horas
            SET
                estudiante_id = $1,
                fecha = $2,
                horas = $3,
                actividad = $4,
                observaciones = $5
            WHERE id = $6
            RETURNING *
        `;

        const values = [
            estudiante_id,
            fecha,
            horas,
            actividad,
            observaciones,
            id
        ];

        const result = await pool.query(query, values);

        res.json({
            mensaje: 'Horas actualizadas correctamente',
            registro: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al actualizar horas'
        });

    }

};

const eliminarHoras = async (req, res) => {

    try {

        const { id } = req.params;

        await pool.query(
            `
            DELETE FROM horas
            WHERE id = $1
            `,
            [id]
        );

        res.json({
            mensaje: 'Registro eliminado correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al eliminar horas'
        });

    }

};

module.exports = {
    registrarHoras,
    obtenerHoras,
    actualizarHoras,
    eliminarHoras
};