const User = require('../models/User');
const Medico = require('../models/Medico');
const Especialidad = require('../models/Especialidad');
const Appointment = require('../models/Appointment');
const Notificacion = require('../models/Notificacion');
const bcrypt = require('bcryptjs');
module.exports = async function seedDb() {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const pwd = await bcrypt.hash('password123', 10);
      const users = await User.insertMany([
        { nombre: 'Ana Martinez', correo: 'ana@example.com', contrasena: pwd, rol: 'paciente' },
        { nombre: 'Dr. Carlos Gomez', correo: 'dr.carlos@example.com', contrasena: pwd, rol: 'medico' },
        { nombre: 'Admin Super', correo: 'admin@example.com', contrasena: pwd, rol: 'admin' }
      ]);
      console.log('Usuarios de ejemplo insertados');
      const esp1 = await Especialidad.create({ nombre: 'Medicina General' });
      const esp2 = await Especialidad.create({ nombre: 'Pediatría' });
      const medico1 = await Medico.create({ nombre: 'Carlos Gomez', idEspecialidad: esp1._id });
      const medico2 = await Medico.create({ nombre: 'Laura Perez', idEspecialidad: esp2._id });
      console.log('Especialidades y medicos insertados');
      await Appointment.create([
        { fecha: new Date('2025-08-01'), hora: '09:30', estado: 'agendada', usuario: users[0]._id, medico: medico1._id, especialidad: esp1._id },
        { fecha: new Date('2025-08-02'), hora: '14:00', estado: 'agendada', usuario: users[0]._id, medico: medico2._id, especialidad: esp2._id }
      ]);
      console.log('Citas de ejemplo insertadas');
      await Notificacion.create([{ mensaje: 'Recordatorio: cita el 2025-08-01', fechaEnvio: new Date(), usuario: users[0]._id }]);
      console.log('Notificaciones insertadas');
    } else {
      console.log('Base de datos ya contiene datos - seed omitido');
    }
  } catch (err) { console.error('Error en seed:', err); }
};