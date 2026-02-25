const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../modelos/user'); 
const router = express.Router();

router.post('/register', async (req, res) => {
  try {

    const hashedPassword = await bcrypt.hash(req.body.password, 10);


    const user = new User({
      usuario: req.body.usuario,
      password: hashedPassword
    });

    await user.save();
    res.status(201).json({ mensaje: "Usuario registrado exitosamente" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


router.post('/login', async (req, res) => {
  try {

    const user = await User.findOne({ usuario: req.body.usuario });
    if (!user) return res.status(401).json({ mensaje: "Usuario no encontrado" });


    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(401).json({ mensaje: "Contraseña incorrecta" });

    res.json({ mensaje: "Autenticación satisfactoria" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;