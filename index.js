const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'maddox08',
    database: 'sistema'
});

db.connect(err => {
    if (err) {
        console.log('Error de conexión:', err);
        return;
    }
    console.log('Conectado a MySQL');
});

app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});

app.post('/usuarios', (req, res) => {
    const { nombre, correo } = req.body;

    const sql = 'INSERT INTO usuarios (nombre, correo) VALUES (?, ?)';
    db.query(sql, [nombre, correo], (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Error al insertar usuario' });
        } else {
            res.json({ mensaje: 'Usuario registrado correctamente' });
        }
    });
});

app.get('/usuarios', (req, res) => {
    const sql = 'SELECT * FROM usuarios';
    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).json({ error: 'Error al obtener usuarios' });
        } else {
            res.json(results);
        }
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});