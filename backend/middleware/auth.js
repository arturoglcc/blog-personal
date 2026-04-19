const jwt = require("jsonwebtoken");

module.exports = function(req, res, next) {
  // 1. Obtener el valor del header Authorization
  const authHeader = req.header("Authorization");

  // 2. Revisar si el header existe y empieza con "Bearer "
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Acceso denegado: Formato de token incorrecto" });
  }

  // 3. Extraer solo el token (quitamos la palabra "Bearer ")
  const token = authHeader.split(" ")[1];

  try {
    // 4. Verificar usando tu variable del .env
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    
    // Guardamos los datos del usuario en la petición para usarlo en las rutas
    req.user = verified; 
    
    next();
  } catch (err) {
    res.status(400).json({ msg: "Token inválido o expirado" });
  }
};
