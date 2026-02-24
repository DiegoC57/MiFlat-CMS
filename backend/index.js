const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads')); // Para que las fotos sean visibles en el navegador

// Ruta de prueba para ver si el server vive
app.get('/', (req, res) => {
    res.send("El servidor está funcionando");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));