require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./src/models/connection');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta base para verificar que la API responde
app.get('/', (req, res) => {
    res.send('API is running correctly!');
});

// Endpoint de Login
app.post('/login', async (req, res) => {
  try {
    const { usuario, password } = req.body;
    const result = await db.query(
      'SELECT * FROM public.usuarios WHERE usuario = $1 AND password = $2',
      [usuario, password]
    );
    if (result.rows.length > 0) {
      const user = result.rows[0];
      res.json({
        success: true,
        token: 'token_de_sesion_123',
        user: { usuario: user.usuario },
      });
    } else {
      res.status(401).json({ message: 'Credenciales inválidas' });
    }
  } catch (err) {
    console.error('[LOGIN ERROR]', err.message);
    res.status(500).json({ message: 'Error al iniciar sesión' });
  }
});


const crudRoutes = require('./src/routes/crud');
app.use('/api/crud', crudRoutes);

const carrosRoutes = require('./src/routes/carros');
app.use('/api/carros', carrosRoutes);


app.use((req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});