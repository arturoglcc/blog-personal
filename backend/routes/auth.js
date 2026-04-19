const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Verificar si el usuario ya existe
    let user = await User.findOne({ username });
    if (user) return res.status(400).json({ msg: "El usuario ya existe" });

    user = new User({ username, password });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();
    res.json({ msg: "Usuario registrado con éxito" });
  } catch (err) {
    res.status(500).send("Error al registrar");
  }
});

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        // 1. Buscar al usuario en la BD
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ msg: "Usuario no encontrado" });
        }

        // 2. COMPARACIÓN SEGURA
        const isMatch = await bcrypt.compare(password, user.password);
    
        if (!isMatch) {
            return res.status(400).json({ msg: "Contraseña incorrecta" });
        }

        // 3. Crear el "Payload" (los datos que viajan ocultos en el token)
        const payload = {
            id: user._id,
            username: user.username,
            role: user.role // <--- ¡ESTO ES LO MÁS IMPORTANTE!
        };

        // 4. Firmar el token con la clave del .env
        const token = jwt.sign(
            payload, 
            process.env.JWT_SECRET, 
            { expiresIn: "24h" }
        );

        res.json({ token });
    } catch (err) {
        res.status(500).json({ msg: "Error en el servidor", error: err.message });
    }
});
 module.exports = router;

