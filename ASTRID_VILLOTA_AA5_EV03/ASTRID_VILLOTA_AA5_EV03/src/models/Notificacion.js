const mongoose = require('mongoose');
const notificacionSchema = new mongoose.Schema({
  mensaje: { type: String, required: true },
  fechaEnvio: { type: Date, required: true },
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
module.exports = mongoose.model('Notificacion', notificacionSchema);