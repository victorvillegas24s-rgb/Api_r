require('dotenv').config()
const express = require('express')
const cors = require('cors')
const db = require('./src/models/connection')
const app = express()

app.use(cors())
app.use(express.json())

app.post('/login', async (req, res) => {
  try {
    const { usuario, password } = req.body
    const result = await db.query(
      'SELECT * FROM public.usuarios WHERE usuario = $1 AND password = $2',
      [usuario, password]
    )
    if (result.rows.length > 0) {
      const user = result.rows[0]
      res.json({
        success: true,
        token: 'token_de_sesion_123',
        user: { usuario: user.usuario },
      })
    } else {
      res.status(401).json({ message: 'Credenciales inválidas' })
    }
  } catch (err) {
    console.error('[LOGIN ERROR]', err.message)
    console.error('[LOGIN STACK]', err.stack)
    res.status(500).json({ message: 'Error al iniciar sesión' })
  }
})

const crudRoutes = require('./src/routes/crud')
app.use('/api/crud', crudRoutes)

const frutasRoutes = require('./src/routes/carros')
app.use('/api/carros', frutasRoutes)

app.listen(3000, (err) => {
  if (err) console.error(err)
  else console.log('Listening on port 3000')
})