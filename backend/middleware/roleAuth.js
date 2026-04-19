module.exports = function (rolesPermitidos) {
  return (req, res, next) => {
    // req.user viene del primer middleware (auth.js)
    if (!rolesPermitidos.includes(req.user.role)) {
      return res.status(403).json({ msg: "Acceso denegado: no tienes permisos suficientes" });
    }
    next();
  };
};
