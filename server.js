const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let pacientes = [];
let citas = [];
let pacienteIdCounter = 1;
let citaIdCounter = 1;

const doctores = [
  { id: 1, nombre: "Dr. Martinez" },
  { id: 2, nombre: "Dra. Rodriguez" },
  { id: 3, nombre: "Dr. Lopez" }
];

function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validarTelefono(telefono) {
  const regex = /^\d{10}$/;
  return regex.test(telefono);
}

function verificarSolapamiento(doctorId, fecha, hora) {
  return citas.some(cita => 
    cita.doctorId === doctorId && 
    cita.fecha === fecha && 
    cita.hora === hora &&
    cita.estado !== 'cancelada'
  );
}

app.post('/api/pacientes', (req, res) => {
  const { nombre, email, telefono } = req.body;

  if (!nombre || !email || !telefono) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  if (!validarEmail(email)) {
    return res.status(400).json({ error: 'Email invalido' });
  }

  if (!validarTelefono(telefono)) {
    return res.status(400).json({ error: 'Telefono invalido' });
  }

  const pacienteExistente = pacientes.find(p => p.email === email);
  if (pacienteExistente) {
    return res.status(400).json({ error: 'El email ya esta registrado' });
  }

  const nuevoPaciente = {
    id: pacienteIdCounter++,
    nombre,
    email,
    telefono
  };

  pacientes.push(nuevoPaciente);
  res.status(201).json(nuevoPaciente);
});

app.get('/api/pacientes', (req, res) => {
  res.json(pacientes);
});

app.get('/api/doctores', (req, res) => {
  res.json(doctores);
});

app.post('/api/citas', (req, res) => {
  const { pacienteId, doctorId, fecha, hora } = req.body;

  if (!pacienteId || !doctorId || !fecha || !hora) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  const paciente = pacientes.find(p => p.id === parseInt(pacienteId));
  if (!paciente) {
    return res.status(404).json({ error: 'Paciente no encontrado' });
  }

  const doctor = doctores.find(d => d.id === parseInt(doctorId));
  if (!doctor) {
    return res.status(404).json({ error: 'Doctor no encontrado' });
  }

  if (verificarSolapamiento(parseInt(doctorId), fecha, hora)) {
    return res.status(409).json({ error: 'El horario ya esta ocupado' });
  }

  const nuevaCita = {
    id: citaIdCounter++,
    pacienteId: parseInt(pacienteId),
    doctorId: parseInt(doctorId),
    fecha,
    hora,
    estado: 'agendada',
    pacienteNombre: paciente.nombre,
    doctorNombre: doctor.nombre
  };

  citas.push(nuevaCita);
  res.status(201).json(nuevaCita);
});

app.get('/api/citas', (req, res) => {
  const citasActivas = citas.filter(c => c.estado === 'agendada');
  res.json(citasActivas);
});

app.delete('/api/citas/:id', (req, res) => {
  const citaId = parseInt(req.params.id);
  const cita = citas.find(c => c.id === citaId);

  if (!cita) {
    return res.status(404).json({ error: 'Cita no encontrada' });
  }

  if (cita.estado === 'cancelada') {
    return res.status(400).json({ error: 'La cita ya esta cancelada' });
  }

  cita.estado = 'cancelada';
  res.json({ message: 'Cita cancelada exitosamente', cita });
});

app.post('/api/reset', (req, res) => {
  pacientes = [];
  citas = [];
  pacienteIdCounter = 1;
  citaIdCounter = 1;
  res.json({ message: 'Sistema reiniciado' });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const server = app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

module.exports = { app, server };
