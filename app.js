const express = require('express');
const app = express();
const mongoose = require('mongoose');

app.use(express.json());

const postRoute = require('./routes/post');
const autenticarRoute = require('./routes/autenticar');

app.use('/servicios', postRoute);
app.use('/autenticar', autenticarRoute);

mongoose.connect('mongodb://localhost:27017/proyecto')
.then(() => console.log('Conectado a MongoDB local'))
.catch(err => console.error('Error de conexión:', err));

app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor activo' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));