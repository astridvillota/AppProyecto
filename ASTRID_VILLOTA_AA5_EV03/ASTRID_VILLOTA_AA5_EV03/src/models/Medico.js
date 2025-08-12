const mongoose = require('mongoose');
const medicoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  idEspecialidad: { type: mongoose.Schema.Types.ObjectId, ref: 'Especialidad' }
}, { timestamps: true });
module.exports = mongoose.model('Medico', medicoSchema);