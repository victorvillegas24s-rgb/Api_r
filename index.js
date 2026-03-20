const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: 'dpg-d6ulj1v5gffc73cr098g-a.oregon-postgres.render.com',
  port: 5433,
  database: 'cafeteria',
  user: 'postgres',
  password: '3315278732Mn',
});

//---------- LOGIN ----------
app.post('/api/login', async (req, res) => {
  const { usuario, contrasena } = req.body || {};

  if (!usuario || !contrasena) {
    return res
      .status(400)
      .json({ ok: false, mensaje: 'Usuario y contraseña son obligatorios' });
  }

  try {
    const { rows } = await pool.query(
      'SELECT * FROM usuarios WHERE usuario = $1 AND contrasena = $2',
      [usuario, contrasena]
    );

    if (rows.length === 0) {
      return res
        .status(401)
        .json({ ok: false, mensaje: 'Usuario o contraseña incorrectos' });
    }

    const usuarioDB = rows[0];

    return res.json({
      ok: true,
      mensaje: 'Login correcto',
      usuario: usuarioDB,
    });
  } catch (err) {
    console.error('Error en login:', err);
    return res
      .status(500)
      .json({ ok: false, mensaje: 'Error interno al validar credenciales' });
  }
});

// ---------- CRUD BEBIDAS ----------
app.get('/api/bebidas', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, nombre, precio, stock FROM bebidas ORDER BY id ASC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bebidas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { rows } = await pool.query(
      'SELECT id, nombre, precio, stock FROM bebidas WHERE id = $1',
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Bebida no encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bebidas', async (req, res) => {
  try {
    const { nombre, precio, stock } = req.body;
    const precioNum = Number(precio);
    const stockInt = stock != null ? parseInt(stock, 10) : 0;

    if (!nombre || Number.isNaN(precioNum)) {
      return res.status(400).json({ error: 'Nombre y precio son obligatorios y deben ser válidos' });
    }

    const { rows } = await pool.query(
      'INSERT INTO bebidas (nombre, precio, stock) VALUES ($1, $2, $3) RETURNING id, nombre, precio, stock',
      [nombre, precioNum, Number.isNaN(stockInt) ? 0 : stockInt]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/bebidas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    let { nombre, precio, stock } = req.body;

    let precioNum = null;
    let stockInt = null;

    if (precio != null) {
      precioNum = Number(precio);
      if (Number.isNaN(precioNum)) {
        return res.status(400).json({ error: 'El precio debe ser numérico' });
      }
    }

    if (stock != null) {
      stockInt = parseInt(stock, 10);
      if (Number.isNaN(stockInt)) {
        return res.status(400).json({ error: 'El stock debe ser un entero' });
      }
    }

    const { rowCount, rows } = await pool.query(
      'UPDATE bebidas SET nombre = COALESCE($1, nombre), precio = COALESCE($2, precio), stock = COALESCE($3, stock) WHERE id = $4 RETURNING id, nombre, precio, stock',
      [nombre ?? null, precioNum, stockInt, id]
    );

    if (rowCount === 0) return res.status(404).json({ error: 'Bebida no encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/bebidas/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { rowCount } = await pool.query('DELETE FROM bebidas WHERE id = $1', [id]);
    if (rowCount === 0) return res.status(404).json({ error: 'Bebida no encontrada' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- CRUD REPOSTERÍA ----------
app.get('/api/reposteria', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, nombre, precio, stock FROM reposteria ORDER BY id ASC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/reposteria/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { rows } = await pool.query(
      'SELECT id, nombre, precio, stock FROM reposteria WHERE id = $1',
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/reposteria', async (req, res) => {
  try {
    const { nombre, precio, stock } = req.body;
    const precioNum = Number(precio);
    const stockInt = stock != null ? parseInt(stock, 10) : 0;

    if (!nombre || Number.isNaN(precioNum)) {
      return res.status(400).json({ error: 'Nombre y precio son obligatorios y deben ser válidos' });
    }

    const { rows } = await pool.query(
      'INSERT INTO reposteria (nombre, precio, stock) VALUES ($1, $2, $3) RETURNING id, nombre, precio, stock',
      [nombre, precioNum, Number.isNaN(stockInt) ? 0 : stockInt]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/reposteria/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    let { nombre, precio, stock } = req.body;

    let precioNum = null;
    let stockInt = null;

    if (precio != null) {
      precioNum = Number(precio);
      if (Number.isNaN(precioNum)) {
        return res.status(400).json({ error: 'El precio debe ser numérico' });
      }
    }

    if (stock != null) {
      stockInt = parseInt(stock, 10);
      if (Number.isNaN(stockInt)) {
        return res.status(400).json({ error: 'El stock debe ser un entero' });
      }
    }

    const { rowCount, rows } = await pool.query(
      'UPDATE reposteria SET nombre = COALESCE($1, nombre), precio = COALESCE($2, precio), stock = COALESCE($3, stock) WHERE id = $4 RETURNING id, nombre, precio, stock',
      [nombre ?? null, precioNum, stockInt, id]
    );

    if (rowCount === 0) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/reposteria/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { rowCount } = await pool.query('DELETE FROM reposteria WHERE id = $1', [id]);
    if (rowCount === 0) return res.status(404).json({ error: 'Producto no encontrado' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`API Cafetería escuchando en http://localhost:${PORT}`);
});
