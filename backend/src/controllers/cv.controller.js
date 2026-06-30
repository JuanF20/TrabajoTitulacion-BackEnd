const pool = require('../config/db');

const subirCV = async (req, res) => {

    try {

        const { usuario_id } = req.body;

        if (!req.file) {

            return res.status(400).json({

                error: 'No se subió ningún PDF'

            });

        }

        /* RUTA CORRECTA PARA EL FRONTEND */

        const rutaPDF =
            `http://localhost:3000/uploads/${req.file.filename}`;

        const query = `
            UPDATE estudiantes
            SET curriculum_pdf = $1
            WHERE usuario_id = $2
            RETURNING *
        `;

        const values = [

            rutaPDF,
            usuario_id

        ];

        const result = await pool.query(

            query,
            values

        );

        res.json({

            mensaje: 'CV subido correctamente',

            estudiante: result.rows[0]

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            error: 'Error al subir CV'

        });

    }

};

module.exports = {

    subirCV

};