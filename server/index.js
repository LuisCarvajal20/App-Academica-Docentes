//servidor API 

//get obtener - post crear - put actualizar - delete eliminar

const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// 1. Obtener todos los docentes
app.get('/docentes', (req, res) => {
    const sql = 'SELECT * FROM docentes';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Error al obtener los docentes' });
        }
        res.json(results);
    });
});

// 2. Obtener un docente por ID (CORREGIDO)
app.get('/docentes/:id', (req, res) => {
    const { id } = req.params; // Faltaba definir id
    const sql = 'SELECT * FROM docentes WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Error al obtener el docente' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Docente no encontrado' });
        }
        res.json(results[0]); // Solo una respuesta aquí
    });
});

// 3. Guardar un nuevo docente
app.post('/docentes', (req, res) => {
    const { nombre, email, telefono, titulo, area_academica, dedicacion, anios_experiencia } = req.body;
    
    if (!nombre?.trim() || !email?.trim() || !telefono?.trim()) {
        return res.status(400).json({ error: 'Campos obligatorios faltantes' });
    }

    const anios = Number(anios_experiencia);
    const sql = 'INSERT INTO docentes (nombre, email, telefono, titulo, area_academica, dedicacion, anios_experiencia) VALUES (?, ?, ?, ?, ?, ?, ?)';
    
    db.query(sql, [nombre.trim(), email.trim(), telefono.trim(), titulo.trim(), area_academica.trim(), dedicacion.trim(), anios], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Error al guardar el docente' });
        }
        res.json({
            id: results.insertId,
            ...req.body,
            anios_experiencia: anios
        });
    });
});

// 4. Actualizar un docente (CORREGIDO EL ERROR DE DOBLE RESPUESTA)
app.put('/docentes/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, email, telefono, titulo, area_academica, dedicacion, anios_experiencia } = req.body;

    const anios = Number(anios_experiencia);
    const sql = 'UPDATE docentes SET nombre = ?, email = ?, telefono = ?, titulo = ?, area_academica = ?, dedicacion = ?, anios_experiencia = ? WHERE id = ?';

    db.query(sql, [nombre.trim(), email.trim(), telefono.trim(), titulo.trim(), area_academica.trim(), dedicacion.trim(), anios, id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Error al actualizar al docente' });
        }
        
        // Importante: results.affectedRows nos dice si se encontró y actualizó algo
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Docente no encontrado' });
        }

        // Enviamos SOLO UNA respuesta de éxito
        res.json({ mensaje: 'Docente actualizado correctamente' });
    });
});

// 5. Eliminar un docente
app.delete('/docentes/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM docentes WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Error al eliminar el docente' });
        }
        res.json({ mensaje: 'Docente eliminado correctamente' });
    });
});

app.listen(3001, () => {
    console.log('Servidor API escuchando en el puerto 3001');
});