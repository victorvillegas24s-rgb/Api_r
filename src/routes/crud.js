const express = require('express');
const router = express.Router();

const funciones = require('../controller/crud');

router.get("/saludo/", funciones.saludo);
router.patch("/actu/:id", funciones.actu);
router.get("/porid/:id", funciones.porid);
router.post("/insertar", funciones.insertar);
router.delete("/eliminar/:id", funciones.eliminar);
router.put("/actualizar/:id", funciones.actualizar);
router.get("/todos", funciones.todos);

module.exports = router;


