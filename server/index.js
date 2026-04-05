//servidor API 

//get obtener - post crear - put actualizar - delete eliminar

const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());

app.use(express.json());

//ruta 1 obtener lista de docentes
app.get('/docentes', (req, res) => {
    const sql = 'SELECT * FROM docentes';
    db.query(sql, (err, results) => {
        if (err) {
            //500 error interno del servidor, fallo la bd
            return res.status(500).json({ error: 'Error al obtener los docentes' });
        } else {
            res.json(results);
        }
    });
});
// ruta 2 OBTENER UN DOCENTE POR ID
app.get('/docentes/:id', (req, res) => {
    const sql = 'SELECT * FROM docentes WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) {
            //500 error interno del servidor, fallo la bd
            return res.status(500).json({ error: 'Error al obtener los docentes' });
        } else {
            res.json(results);
        }
        if (!results.length) {
        //404 no encontrado, el id no existe
        return res.status(404).json({ error: 'Docente no encontrado' });
        }
        res.json(results[0]);
    }); 
});
//ruta 3 guardar un nuevo docente
app.post('/docentes', (req, res) => {
    const { nombre, email, telefono, titulo, area_academica, dedicacion, anios_experiencia } = req.body;
     if (!nombre?.trim() || !email?.trim() || !telefono?.trim() || !titulo?.trim() || !area_academica?.trim() || !dedicacion?.trim()) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
     }
     const anios =Number(anios_experiencia);
     if (isNaN(anios) || anios < 0) {
        return res.status(400).json({ error: 'Años de experiencia debe ser un número válido' });
     }
    
    const sql = 'INSERT INTO docentes (nombre, email, telefono, titulo, area_academica, dedicacion, anios_experiencia) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [nombre.trim(), email.trim(), telefono.trim(), titulo.trim(), area_academica.trim(), dedicacion.trim(), anios], (err, results) => {
        if (err) {
            //500 error interno del servidor, fallo la bd
            return res.status(500).json({ error: 'Error al guardar el docente' });
        } else {
            res.json({
                id: results.insertId,
                nombre: nombre.trim(),
                email: email.trim(),
                telefono: telefono.trim(),
                titulo: titulo.trim(), 
                area_academica: area_academica.trim(),
                dedicacion: dedicacion.trim(), 
                anios_experiencia: anios
            });
        }
       
    }); 
});

//ruta 4 actualizar un docente
app.put('/docentes/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, email, telefono, titulo, area_academica, dedicacion, anios_experiencia } = req.body;
    if (!nombre?.trim() || !email?.trim() || !telefono?.trim() || !titulo?.trim() || !area_academica?.trim() || !dedicacion?.trim()) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
     }
    const anios = Number(anios_experiencia);
    if (isNaN(anios) || anios < 0) {
        return res.status(400).json({ error: 'Años de experiencia debe ser un número válido' });
    }

    const sql = 'UPDATE docentes SET nombre = ?, email = ?, telefono = ?, titulo = ?, area_academica = ?, dedicacion = ?, anios_experiencia = ? WHERE id = ?';
    db.query(sql, [nombre.trim(), email.trim(), telefono.trim(), titulo.trim(), area_academica.trim(), dedicacion.trim(), anios, id], (err, results) => {
        if (err) {
            //500 error interno del servidor, fallo la bd
            return res.status(500).json({ error: 'Error al actualizar al docente' });
        } else {
            res.json({mensaje: 'Docente actualizado correctamente'});
        }
        if (!results.length) {
        //404 no encontrado, el id no existe
        return res.status(404).json({ error: 'Docente no encontrado' });
        }
        res.json(results[0]);
    }); 
});
//ruta 5 eliminar un docente
app.delete('/docentes/:id', (req, res) => {
    const { id } = req.params;  
    const sql = 'DELETE FROM docentes WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) {
            //500 error interno del servidor, fallo la bd
            return res.status(500).json({ error: 'Error al eliminar el docente' });
        } else {
            res.json({mensaje: 'Docente eliminado correctamente'});
        }
    }); 
});
app.listen(3001, () => {
    console.log('Servidor API escuchando en el puerto 3001');
});