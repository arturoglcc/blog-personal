require("dotenv").config(); // 1. Carga las variables al inicio
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// 2. Usamos process.env para leer la URI oculta
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Mongo conectado con éxito"))
  .catch(err => console.error("Error de conexión:", err));

app.use("/api/posts", require("./routes/posts"));
app.use("/api/comments", require("./routes/comments"));
app.use("/api/auth", require("./routes/auth"));
app.use(express.static("public"));

// 3. Usamos el puerto del .env o el 3000 por defecto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
