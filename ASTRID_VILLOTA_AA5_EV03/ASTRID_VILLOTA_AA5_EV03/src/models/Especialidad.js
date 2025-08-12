const mongoose = require('mongoose');
const especialidadSchema = new mongoose.Schema({ nombre: { type: String, required: true } }, { timestamps: true });
module.exports = mongoose.model('Especialidad', especialidadSchema);