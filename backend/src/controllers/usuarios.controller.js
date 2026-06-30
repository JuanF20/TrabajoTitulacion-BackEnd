const pool = require('../config/db');

const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');

const registrarUsuario = async (req, res) => {

    try {

        const { nombre, correo, password, rol } = req.body;

        const passwordHash = await bcrypt.hash(password, 10);

        const query = `
            INSERT INTO usuarios(nombre,correo, password, rol)
            VALUES($1, $2, $3, $4)
            RETURNING *
        `;

        const values = [
            nombre,
            correo,
            passwordHash,
            rol
        ];

        const result = await pool.query(
            query,
            values
        );

        const usuario = result.rows[0];

        delete usuario.password;

        res.json({
            mensaje: 'Usuario registrado correctamente',
            usuario
        });

    } catch (error) {

        console.error(error);

        if (error.code === '23505') {

            return res.status(400).json({
                error: 'El correo ya existe'
            });

        }

        res.status(500).json({
            error: 'Error al registrar usuario'
        });

    }

};

const loginUsuario = async (req, res) => {

    try {

        const { correo, password } = req.body;

        const query = `
            SELECT * FROM usuarios
            WHERE correo = $1
        `;

        const result = await pool.query(
            query,
            [correo]
        );

        if (result.rows.length === 0) {

            return res.status(400).json({
                error: 'Correo no encontrado'
            });

        }

        const usuario = result.rows[0];

        const passwordValido = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!passwordValido) {

            return res.status(400).json({
                error: 'Contraseña incorrecta'
            });

        }

        const token = jwt.sign(
            {
                id: usuario.id,
                correo: usuario.correo,
                rol: usuario.rol
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '8h'
            }
        );

        console.log(
            'Usuario autenticado:',
            usuario.correo
        );

        delete usuario.password;

        res.json({
            mensaje: 'Login exitoso',
            token,
            usuario
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error en el login'
        });

    }

};

module.exports = {
    registrarUsuario,
    loginUsuario
};