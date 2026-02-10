const express = require('express');
const router = express.Router();

const functiones = require('../controller/crud');

router.get("/saludo/", functiones.saludo);

router.patch("/actu/:id", functiones.actu);

router.get("/porid/:id", functiones.porid);

router.post("/insertar", functiones.insertar);

router.delete("/eliminar/:id", functiones.eliminar);

router.put("/actualizar/:id", functiones.actualizar);

router.get("/todos", functiones.todos);

module.exports = router;


