const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(express.json());
app.use(cors());

// ENDPOINT 1: GET (Obtener publicaciones)
app.get('/api/publicaciones', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.id_publicacion, p.mensaje, p.fecha, u.nombre AS autor, c.nombre_curso AS curso, cat.nombres AS catedratico
            FROM Publicacion p
            JOIN Usuario u ON p.id_usuario = u.id_usuario
            LEFT JOIN Curso c ON p.id_curso = c.id_curso
            LEFT JOIN Catedratico cat ON p.id_catedratico = cat.id_catedratico
            ORDER BY p.fecha DESC
        `);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener las publicaciones' });
    }
});

// ENDPOINT 2: POST (Crear un nuevo usuario)
app.post('/api/usuarios', async (req, res) => {
    try {
        const { nombre, apellidos, correo, contrasenia, registro_academico } = req.body;
        const [result] = await db.query(
            'INSERT INTO Usuario (nombre, apellidos, correo, contrasenia, registro_academico) VALUES (?, ?, ?, ?, ?)',
            [nombre, apellidos, correo, contrasenia, registro_academico]
        );
        res.status(201).json({ mensaje: 'Usuario creado exitosamente', id: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al crear el usuario' });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});