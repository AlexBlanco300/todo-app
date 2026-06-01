const express = require("express");
const app = express();
const cors = require('cors');
const PORT = 3000;

app.use(cors({ origin: 'http://localhost:5174' }));

app.get("/", (req, res) => {
  res.send("Backend funcionando");
});

app.get("/api/hello",(req,res)=> {
    res.json({
        message: "hola desde mi propio backend",
    })
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});
