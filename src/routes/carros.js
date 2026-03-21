const express = require('express');
const router = express.Router();

const funciones = require('../controller/carros');

router.patch("/act_modelo/:id", funciones.act_modelo);
router.get("/id_carro/:id", funciones.id_carro);
router.post("/nuevo_carro", funciones.nuevo_carro);
router.delete("/eliminar_carro/:id", funciones.eliminar_carro);
router.put("/marca_modelo/:id", funciones.marca_modelo);
router.put("/:id", funciones.actualizar_carro);
router.get("/lista_carros", funciones.lista_carros);

module.exports = router;