const pool = require('../config/db');

const registrarEstudiante = async (req, res) => {

    try {

        const {
            cedula,
            nombres,
            apellidos,
            correo,
            telefono,
            carrera,
            semestre,
            usuario_id
        } = req.body;

        const query = `
            INSERT INTO estudiantes
            (
                cedula,
                nombres,
                apellidos,
                correo,
                telefono,
                carrera,
                semestre,
                usuario_id
            )
            VALUES($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *
        `;

        const values = [
            cedula,
            nombres,
            apellidos,
            correo,
            telefono,
            carrera,
            semestre,
            usuario_id
        ];

        const result = await pool.query(query, values);

        res.json({
            mensaje: 'Estudiante registrado correctamente',
            estudiante: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al registrar estudiante'
        });

    }

};

const obtenerEstudiantes = async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT * FROM estudiantes
            ORDER BY id DESC
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al obtener estudiantes'
        });

    }

};

const obtenerPerfilEstudiante = async (req, res) => {

    try {

        const { usuario_id } = req.params;

        const query = `
            SELECT *
            FROM estudiantes
            WHERE usuario_id = $1
        `;

        const result = await pool.query(
            query,
            [usuario_id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                error: 'Perfil no encontrado'
            });

        }

        res.json(result.rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al obtener perfil'
        });

    }

};


const actualizarEstudiante = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            cedula,
            nombres,
            apellidos,
            correo,
            telefono,
            carrera,
            semestre,
            usuario_id
        } = req.body;

        const query = `
            UPDATE estudiantes
            SET
                cedula = $1,
                nombres = $2,
                apellidos = $3,
                correo = $4,
                telefono = $5,
                carrera = $6,
                semestre = $7,
                usuario_id = $8
            WHERE id = $9
            RETURNING *
        `;

        const values = [
            cedula,
            nombres,
            apellidos,
            correo,
            telefono,
            carrera,
            semestre,
            usuario_id,
            id
        ];

        const result = await pool.query(query, values);

        res.json({
            mensaje: 'Estudiante actualizado correctamente',
            estudiante: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al actualizar estudiante'
        });

    }

};

const eliminarEstudiante = async (req, res) => {

    try {

        const { id } = req.params;

        await pool.query(
            `
            DELETE FROM estudiantes
            WHERE id = $1
            `,
            [id]
        );

        res.json({
            mensaje: 'Estudiante eliminado correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al eliminar estudiante'
        });

    }

};

module.exports = {
    registrarEstudiante,
    obtenerEstudiantes,
    obtenerPerfilEstudiante,
    actualizarEstudiante,
    eliminarEstudiante
};