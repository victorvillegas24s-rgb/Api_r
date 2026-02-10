const db = require('../../connection');
function lista_carros(req, res){
    try {
            const query = "SELECT * FROM carros ORDER BY id ";
            const resultado =  db.query(query);
    
            res.json(resultado.rows); 
            
        } catch (err) {
            console.error(err);
            res.status(500).send("Error");''
        }
}

function marca_modelo (req, res){
        const { id } = req.params;
        const { marca, modelo } = req.body; 
        try {
           const query = "UPDATE carros SET marca = $1, modelo = $2 WHERE id = $3";
            db.query(query, [marca, modelo, id]);
    
            res.json({
                mensaje: "Carro actualizado",
                id: id
            });
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al actualizar los datos");
        }
}

async function eliminar_carro (req, res){
    const { id } = req.params; 
        try {
            const query = "DELETE FROM carros WHERE id = $1";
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

function nuevo_carro(req, res){
    try {
          const { marca, modelo } = req.body;
          const query = "INSERT INTO carros (marca, modelo) VALUES ($1, $2)";
          db.query(query, [marca, modelo]);
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al insertar datos");
        }
        res.send("Datos de la marco y modelo insertados"); 
}

async function id_carro(req, res){
    const { id } = req.params; 
        try {
            const query = "SELECT * FROM carros WHERE id = $1";
            const resultado = await db.query(query, [id]);
            
            res.json(resultado.rows[0]);
            
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al obtener el carro");
        }
}

function act_modelo(req, res){
    const { id } = req.params;
       const { modelo } = req.body; 
       try {
            const query = "UPDATE carros SET modelo = $1 WHERE id = $2";
            db.query(query, [modelo, id]);
    
            res.json({
                mensaje: "Modelo actualizado con éxito",
                id: id
            });
        } catch (err) {
            console.error(err);
            res.status(500).send("Error al actualizar el modelo");
        }
}

module.exports = {
    lista_carros,
    marca_modelo,
    eliminar_carro,
    nuevo_carro,
    id_carro,
    act_modelo
}