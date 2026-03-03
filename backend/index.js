const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

//Configuracion gral 
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'fla_cms_secret_key_dev';
const NOTICIAS_FILE = path.join(__dirname, 'data', 'noticias.json');

// ─ Administrador unico(contrasena hasheada con bcrypt)
// Hash generado de: "admin123"   →  cámbiala antes de producción
const ADMIN = {
    username: 'admin',
    passwordHash: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh6m'
};

// Multer: configuración de almacenamiento 
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, 'uploads');
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Tipo de archivo no permitido. Solo imágenes (jpg, png, gif) y PDF.'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 } //10 MB maximo
});

// Helpers para el archivo JSON noticias 
function leerNoticias() {
    const dataDir = path.join(__dirname, 'data');
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    if (!fs.existsSync(NOTICIAS_FILE)) fs.writeFileSync(NOTICIAS_FILE, '[]', 'utf8');
    return JSON.parse(fs.readFileSync(NOTICIAS_FILE, 'utf8'));
}

function guardarNoticias(noticias) {
    fs.writeFileSync(NOTICIAS_FILE, JSON.stringify(noticias, null, 2), 'utf8');
}

// Middleware: verificar token JWT 
function verificarToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>
    if (!token) return res.status(401).json({ error: 'Token requerido.' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Token inválido o expirado.' });
        req.user = user;
        next();
    });
}
//  RUTAS
// Ruta de prueba 
app.get('/', (req, res) => {
    res.send('servidor funcionando');
});

// LOGIN 
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Usuario y contraseña requeridos.' });
    }

    if (username !== ADMIN.username) {
        return res.status(401).json({ error: 'Credenciales incorrectas.' });
    }

    const passwordValida = await bcrypt.compare(password, ADMIN.passwordHash);
    if (!passwordValida) {
        return res.status(401).json({ error: 'Credenciales incorrectas.' });
    }

    const token = jwt.sign({ username: ADMIN.username }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, message: 'Login exitoso.' });
});

// NOTICIAS: Listar (publico) 
app.get('/api/noticias', (req, res) => {
    const noticias = leerNoticias();
    res.json(noticias);
});

// NOTICIAS: Crear 
// Plantillas soportadas:
//   pdf          - requiere archivo PDF  (campo: 'archivo')
//   imagen-texto - requiere imagen       (campo: 'imagen')
//   texto        - solo titulo + contenido
//
// Se protege con JWT para que solo el admin pueda crear noticias.
app.post('/api/noticias', verificarToken, upload.fields([
    { name: 'archivo', maxCount: 1 },
    { name: 'imagen', maxCount: 1 }
]), (req, res) => {
    const { titulo, contenido, plantilla } = req.body;

    if (!titulo || !plantilla) {
        return res.status(400).json({ error: 'Se requieren "titulo" y "plantilla".' });
    }

    const plantillasValidas = ['pdf', 'imagen-texto', 'texto'];
    if (!plantillasValidas.includes(plantilla)) {
        return res.status(400).json({ error: `Plantilla inválida. Opciones: ${plantillasValidas.join(', ')}.` });
    }

    // Validar archivos segun plantilla
    if (plantilla === 'pdf' && (!req.files || !req.files['archivo'])) {
        return res.status(400).json({ error: 'La plantilla "pdf" requiere un archivo PDF.' });
    }
    if (plantilla === 'imagen-texto' && (!req.files || !req.files['imagen'])) {
        return res.status(400).json({ error: 'La plantilla "imagen-texto" requiere una imagen.' });
    }

    // Construir objeto noticia
    const noticias = leerNoticias();
    const nuevaNoticia = {
        id: noticias.length > 0 ? noticias[noticias.length - 1].id + 1 : 1,
        plantilla,
        titulo,
        contenido: contenido || '',
        fecha: new Date().toISOString(),
    };

    if (plantilla === 'pdf' && req.files['archivo']) {
        nuevaNoticia.archivoPDF = `/uploads/${req.files['archivo'][0].filename}`;
    }

    if (plantilla === 'imagen-texto' && req.files['imagen']) {
        nuevaNoticia.imagenURL = `/uploads/${req.files['imagen'][0].filename}`;
    }

    noticias.push(nuevaNoticia);
    guardarNoticias(noticias);

    res.status(201).json({ message: 'Noticia creada exitosamente.', noticia: nuevaNoticia });
});

// NOTICIAS: Eliminar (protegida)
app.delete('/api/noticias/:id', verificarToken, (req, res) => {
    let noticias = leerNoticias();
    const id = parseInt(req.params.id);
    const index = noticias.findIndex(n => n.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Noticia no encontrada.' });
    }

    noticias.splice(index, 1);
    guardarNoticias(noticias);
    res.json({ message: 'Noticia eliminada.' });
});

// Manejo de errores de Multer 
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError || err.message) {
        return res.status(400).json({ error: err.message });
    }
    next(err);
});

// Inicio del servidor 
app.listen(PORT, () => console.log(`Servidor FLA CMS corriendo en http://localhost:${PORT}`));