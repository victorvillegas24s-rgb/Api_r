const db = require('../models/connection');
async function lista_carros(req, res){
    try {
        const query = "SELECT * FROM carros ORDER BY id ";
        const resultado = await db.query(query);
        res.json(resultado.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error");
    }
}

async function actualizar_carro(req, res) {
  const id = req.params.id
  const { marca, modelo } = req.body
  console.log('[UPDATE CARRO] Datos recibidos:', { id, marca, modelo, body: req.body })

  try {
    const query = "UPDATE public.carros SET marca = $1, modelo = $2 WHERE id = $3"
    await db.query(query, [marca, modelo, id])
    res.status(200).json({ mensaje: "Carro actualizado", id })
  } catch (err) {
    console.error('[UPDATE CARRO] Error:', err.message)
    console.error('[UPDATE CARRO] Stack:', err.stack)
    res.status(500).json({ message: "Error al actualizar los datos" })
  }
}

async function marca_modelo(req, res) {
  return actualizar_carro(req, res)
}

async function eliminar_carro (req, res){
    const { id } = req.params;
    try {
        const query = "DELETE FROM carros WHERE id = $1";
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

async function nuevo_carro(req, res){
    try {
        const { marca, modelo } = req.body;
        const query = "INSERT INTO carros (marca, modelo) VALUES ($1, $2)";
        await db.query(query, [marca, modelo]);
        res.send("Datos de la marca y modelo insertados");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al insertar datos");
    }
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

async function act_modelo(req, res){
    const { id } = req.params;
    const { modelo } = req.body;
    try {
        const query = "UPDATE carros SET modelo = $1 WHERE id = $2";
        await db.query(query, [modelo, id]);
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
  actualizar_carro,
  eliminar_carro,
  nuevo_carro,
  id_carro,
  act_modelo,
}