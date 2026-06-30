const pool = require('../config/db');

const registrarPractica = async (req, res) => {

    try {

        const {
            estudiante_id,
            empresa_id,
            fecha_inicio,
            fecha_fin,
            horas_cumplidas
        } = req.body;

        const query = `
            INSERT INTO practicas
            (
                estudiante_id,
                empresa_id,
                fecha_inicio,
                fecha_fin,
                horas_cumplidas
            )
            VALUES($1, $2, $3, $4, $5)
            RETURNING *
        `;

        const values = [
            estudiante_id,
            empresa_id,
            fecha_inicio,
            fecha_fin,
            horas_cumplidas
        ];

        const result = await pool.query(query, values);

        res.json({
            mensaje: 'Práctica registrada correctamente',
            practica: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al registrar práctica'
        });

    }

};

const obtenerPracticas = async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT * FROM practicas
            ORDER BY id DESC
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al obtener prácticas'
        });

    }

};

const actualizarPractica = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            fecha_inicio,
            fecha_fin,
            horas_cumplidas
        } = req.body;

        const query = `
            UPDATE practicas
            SET
                fecha_inicio = $1,
                fecha_fin = $2,
                horas_cumplidas = $3
            WHERE id = $4
            RETURNING *
        `;

        const values = [
            fecha_inicio,
            fecha_fin,
            horas_cumplidas,
            id
        ];

        const result = await pool.query(query, values);

        res.json({
            mensaje: 'Práctica actualizada correctamente',
            practica: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al actualizar práctica'
        });

    }

};

const eliminarPractica = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM practicas WHERE id = $1 RETURNING *',
            [id]
        );

        res.json({
            mensaje: 'Práctica eliminada correctamente',
            practica: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al eliminar práctica'
        });

    }

};

module.exports = {
    registrarPractica,
    obtenerPracticas,
    actualizarPractica,
    eliminarPractica
};