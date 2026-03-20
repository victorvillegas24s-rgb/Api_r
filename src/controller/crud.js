const db = require('../models/connection');

function saludo(req, res){
    res.send("hello world");
}

async function todos(req, res){
    try {
        const query = "SELECT * FROM usuarios";
        const resultado = await db.query(query);
        res.json(resultado.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error");
    }
}

async function actualizar (req, res){
    const { id } = req.params;
    const { usuario, password } = req.body;
    try {
        const query = "UPDATE usuarios SET usuario = $1, password = $2 WHERE id = $3";
        await db.query(query, [usuario, password, id]);
        res.json({
            mensaje: "Recurso actualizado con éxito",
            id: id
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al actualizar los datos");
    }
}

async function eliminar (req, res){
    const { id } = req.params;
    try {
        const query = "DELETE FROM usuarios WHERE id = $1";
        await db.query(query, [id]);
        res.json({
            mensaje: "Registro eliminado correctamente",
            id: id
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al intentar eliminar el registro");
    }
}

async function insertar(req, res){
    try {
        const { usuario, password } = req.body;
        const query = "INSERT INTO usuarios (usuario, password) VALUES ($1, $2)";
        await db.query(query, [usuario, password]);
        res.send("Datos insertados");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al insertar datos");
    }
}

async function porid(req, res){
    const { id } = req.params; 
        try {
            const query = "SELECT * FROM usuarios WHERE id = $1";
            const resultado = await db.query(query, [id]);
            
            res.json(resultado.rows[0]);
            
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al obtener el usuario");
        }
}

async function actu(req, res){
    const { id } = req.params;
    const { password } = req.body;
    try {
        const query = "UPDATE usuarios SET password = $1 WHERE id = $2";
        await db.query(query, [password, id]);
        res.json({
            mensaje: "Contraseña actualizada con éxito",
            id: id
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al actualizar la contraseña");
    }
}

module.exports = {
    saludo,
    todos,
    actualizar,
    eliminar,
    insertar,
    porid,
    actu
}