const express = require('express');
const router = express.Router();
const Juego = require('../models/juego');

const MSG_DUPLICADO = 'Ya existe un juego con ese título';
const MSG_DATOS =
  'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios';

const idValido = (id) => /^[0-9a-fA-F]{24}$/.test(id);

function errorDatos(error, res) {
  if (error.code === 11000) {
    return res.status(400).json({ error: MSG_DUPLICADO });
  }
  return res.status(400).json({ error: MSG_DATOS });
}


// ---------- Ejercicio 1: lectura ----------

router.get('/', async (req, res) => {
  try {
    const filtro = {};

    if (req.query.plataforma) {
      filtro.plataforma = req.query.plataforma;
    }

    if (req.query.max !== undefined) {
      const max = Number(req.query.max);
      if (req.query.max.trim() === '' || isNaN(max)) {
        return res.status(400).json({ error: 'max debe ser un número' });
      }
      filtro.precio = { $lte: max };
    }

    const juegos = await Juego.find(filtro).sort({ titulo: 1 });
    res.json(juegos);
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  if (!idValido(id)) {
    return res.status(400).json({ error: 'Id no válido' });
  }
  try {
    const juego = await Juego.findById(id);
    if (!juego) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }
    res.json(juego);
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
});


// ---------- Ejercicio 2: crear, modificar, borrar ----------

router.post('/', async (req, res) => {
  try {
    const juego = await Juego.create(req.body);
    res.status(201).json(juego);
  } catch (error) {
    errorDatos(error, res);
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  if (!idValido(id)) {
    return res.status(400).json({ error: 'Id no válido' });
  }
  try {
    const juego = await Juego.findByIdAndUpdate(id, req.body, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!juego) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }
    res.json(juego);
  } catch (error) {
    errorDatos(error, res);
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  if (!idValido(id)) {
    return res.status(400).json({ error: 'Id no válido' });
  }
  try {
    const juego = await Juego.findByIdAndDelete(id);
    if (!juego) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;