const pool = require('../config/db');

/* REGISTRAR EMPRESA */

const registrarEmpresa = async (req, res) => {


try {

    const {
        nombre,
        direccion,
        telefono,
        correo
    } = req.body;

    const query = `
        INSERT INTO empresas
        (
            nombre,
            direccion,
            telefono,
            correo
        )
        VALUES($1, $2, $3, $4)
        RETURNING *
    `;

    const values = [
        nombre,
        direccion,
        telefono,
        correo
    ];

    const result = await pool.query(query, values);

    res.json({
        mensaje: 'Empresa registrada correctamente',
        empresa: result.rows[0]
    });

} catch (error) {

    console.error(error);

    res.status(500).json({
        error: 'Error al registrar empresa'
    });

}


};

/* OBTENER EMPRESAS */

const obtenerEmpresas = async (req, res) => {


try {

    const result = await pool.query(`
        SELECT *
        FROM empresas
        ORDER BY id DESC
    `);

    res.json(result.rows);

} catch (error) {

    console.error(error);

    res.status(500).json({
        error: 'Error al obtener empresas'
    });

}


};

/* ACTUALIZAR EMPRESA */

const actualizarEmpresa = async (req, res) => {


try {

    const { id } = req.params;

    const {
        nombre,
        direccion,
        telefono,
        correo
    } = req.body;

    const query = `
        UPDATE empresas
        SET
            nombre = $1,
            direccion = $2,
            telefono = $3,
            correo = $4
        WHERE id = $5
        RETURNING *
    `;

    const values = [
        nombre,
        direccion,
        telefono,
        correo,
        id
    ];

    const result = await pool.query(
        query,
        values
    );

    res.json({
        mensaje: 'Empresa actualizada correctamente',
        empresa: result.rows[0]
    });

} catch (error) {

    console.error(error);

    res.status(500).json({
        error: 'Error al actualizar empresa'
    });

}


};

/* ELIMINAR EMPRESA */

const eliminarEmpresa = async (req, res) => {


try {

    const { id } = req.params;

    const result = await pool.query(
        `
        DELETE FROM empresas
        WHERE id = $1
        RETURNING *
        `,
        [id]
    );

    res.json({
        mensaje: 'Empresa eliminada correctamente',
        empresa: result.rows[0]
    });

} catch (error) {

    console.error(error);

    res.status(500).json({
        error: 'Error al eliminar empresa'
    });

}


};

/* GUARDAR PERFIL EMPRESA */

const guardarPerfilEmpresa = async (req, res) => {


try {

    const {
        usuario_id,
        empresa,
        area,
        responsable,
        correo
    } = req.body;

    const query = `
        INSERT INTO perfil_empresa
        (
            usuario_id,
            empresa,
            area,
            responsable,
            correo
        )
        VALUES($1, $2, $3, $4, $5)
        RETURNING *
    `;

    const values = [
        usuario_id,
        empresa,
        area,
        responsable,
        correo
    ];

    const result = await pool.query(
        query,
        values
    );

    res.json({
        mensaje: 'Perfil empresa guardado',
        perfil: result.rows[0]
    });

} catch (error) {

    console.error(error);

    res.status(500).json({
        error: 'Error al guardar perfil empresa'
    });

}


};

/* OBTENER PERFIL EMPRESA */

const obtenerPerfilEmpresa = async (req, res) => {


try {

    const { id } = req.params;

    const result = await pool.query(
        `
        SELECT *
        FROM perfil_empresa
        WHERE usuario_id = $1
        `,
        [id]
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
        error: 'Error al obtener perfil empresa'
    });

}


};

module.exports = {
registrarEmpresa,
obtenerEmpresas,
actualizarEmpresa,
eliminarEmpresa,
guardarPerfilEmpresa,
obtenerPerfilEmpresa
};
