const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// ruta prueba para ver si el server viveee
app.get('/', (req, res) => {
    res.send("El servidor está funcionando");
});

app.get('/api/noticias', (req,res) => {
    res.json([
        { id:1, titulo: "PRIMERA NOTICIA", contenido: "Hoy se dio inicio MiFLat-CSM y esta es una prueba de que esta funcionando"}
    ]);
}
)
const PORT = 5000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));