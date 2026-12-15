const mongoose = require('mongoose');

const juegoSchema = new mongoose.Schema({
  titulo: { type: String, required: true, trim: true, unique: true },
  plataforma: { type: String, required: true, trim: true },
  precio: { type: Number, required: true, min: 0 },
});

module.exports = mongoose.model('Juego', juegoSchema);
