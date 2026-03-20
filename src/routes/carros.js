const express = require('express');
const router = express.Router();

const functiones = require('../controller/carros');

router.patch("/act_modelo/:id", functiones.act_modelo);//funka

router.get("/id_carro/:id", functiones.id_carro);//funka

router.post("/nuevo_carro", functiones.nuevo_carro);//funka

router.delete("/eliminar_carro/:id", functiones.eliminar_carro);//funka

router.put("/marca_modelo/:id", functiones.marca_modelo)
router.put("/:id", functiones.actualizar_carro) // PUT /api/carros/:id

router.get("/lista_carros", functiones.lista_carros); //funka

module.exports = router;