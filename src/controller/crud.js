const db = require('../../connection');

function saludo(req, res){
    res.send("hello world");
}

function todos(req, res){
    try {
            const query = "SELECT * FROM usuarios";
            const resultado =  db.query(query);
    
            res.json(resultado.rows); 
            
        } catch (err) {
            console.error(err);
            res.status(500).send("Error");''
        }
}

function actualizar (req, res){
        const { id } = req.params;
        const { usuario, password } = req.body; 
        try {
            
            const query = "UPDATE usuarios SET usuario = $1, password = $2 WHERE id = $3";
            db.query(query, [usuario, password, id]);
    
            res.json({
                mensaje: "Recurso actualizado con éxito",
                id: id
            });
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al actualizar los datos");
        }
}

function eliminar (req, res){
    const { id } = req.params; 
        try {
            const query = "DELETE FROM usuarios WHERE id = $1";
            db.query(query, [id]);
    
            res.json({
                mensaje: "Registro eliminado correctamente",
                id: id
            });
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al intentar eliminar el registro");
        }
}

function insertar(req, res){
    try {
          const { usuario, password } = req.body;
          const query = "INSERT INTO usuarios (usuario, password) VALUES ($1, $2)";
          db.query(query, [usuario, password]);
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al insertar datos");
        }
        res.send("Datos insertados"); 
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

function actu(req, res){
    const { id } = req.params;
       const { password } = req.body; 
       try {
            const query = "UPDATE usuarios SET password = $1 WHERE id = $2";
            db.query(query, [password, id]);
    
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