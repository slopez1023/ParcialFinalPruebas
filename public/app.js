const API_URL = 'http://localhost:3000/api';

async function cargarDoctores() {
    try {
        const response = await fetch(`${API_URL}/doctores`);
        const doctores = await response.json();
        const select = document.getElementById('doctor-select');
        
        doctores.forEach(doctor => {
            const option = document.createElement('option');
            option.value = doctor.id;
            option.textContent = doctor.nombre;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar doctores:', error);
    }
}

async function cargarPacientes() {
    try {
        const response = await fetch(`${API_URL}/pacientes`);
        const pacientes = await response.json();
        const select = document.getElementById('paciente-select');
        
        select.innerHTML = '<option value="">Seleccione un paciente</option>';
        
        pacientes.forEach(paciente => {
            const option = document.createElement('option');
            option.value = paciente.id;
            option.textContent = paciente.nombre;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar pacientes:', error);
    }
}

async function cargarCitas() {
    try {
        const response = await fetch(`${API_URL}/citas`);
        const citas = await response.json();
        const listaCitas = document.getElementById('lista-citas');
        
        if (citas.length === 0) {
            listaCitas.innerHTML = '<p class="sin-citas">No hay citas agendadas</p>';
            return;
        }
        
        listaCitas.innerHTML = '';
        
        citas.forEach(cita => {
            const citaDiv = document.createElement('div');
            citaDiv.className = 'cita-item';
            citaDiv.innerHTML = `
                <p><strong>Paciente:</strong> ${cita.pacienteNombre}</p>
                <p><strong>Doctor:</strong> ${cita.doctorNombre}</p>
                <p><strong>Fecha:</strong> ${cita.fecha}</p>
                <p><strong>Hora:</strong> ${cita.hora}</p>
                <button class="btn-cancelar" data-id="${cita.id}">Cancelar Cita</button>
            `;
            listaCitas.appendChild(citaDiv);
        });
        
        document.querySelectorAll('.btn-cancelar').forEach(btn => {
            btn.addEventListener('click', cancelarCita);
        });
    } catch (error) {
        console.error('Error al cargar citas:', error);
    }
}

function mostrarMensaje(elementId, mensaje, tipo) {
    const elemento = document.getElementById(elementId);
    elemento.textContent = mensaje;
    elemento.className = `mensaje ${tipo}`;
    elemento.style.display = 'block';
    
    setTimeout(() => {
        elemento.style.display = 'none';
    }, 5000);
}

document.getElementById('form-paciente').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value
    };
    
    try {
        const response = await fetch(`${API_URL}/pacientes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            mostrarMensaje('mensaje-paciente', 'Paciente registrado exitosamente', 'exito');
            document.getElementById('form-paciente').reset();
            cargarPacientes();
        } else {
            mostrarMensaje('mensaje-paciente', data.error, 'error');
        }
    } catch (error) {
        mostrarMensaje('mensaje-paciente', 'Error al registrar paciente', 'error');
    }
});

document.getElementById('form-cita').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        pacienteId: document.getElementById('paciente-select').value,
        doctorId: document.getElementById('doctor-select').value,
        fecha: document.getElementById('fecha').value,
        hora: document.getElementById('hora').value
    };
    
    try {
        const response = await fetch(`${API_URL}/citas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            mostrarMensaje('mensaje-cita', 'Cita agendada exitosamente', 'exito');
            document.getElementById('form-cita').reset();
            cargarCitas();
        } else {
            mostrarMensaje('mensaje-cita', data.error, 'error');
        }
    } catch (error) {
        mostrarMensaje('mensaje-cita', 'Error al agendar cita', 'error');
    }
});

async function cancelarCita(e) {
    const citaId = e.target.getAttribute('data-id');
    
    if (!confirm('Esta seguro de cancelar esta cita?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/citas/${citaId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            cargarCitas();
        } else {
            const data = await response.json();
            alert('Error: ' + data.error);
        }
    } catch (error) {
        alert('Error al cancelar cita');
    }
}

document.getElementById('btn-actualizar').addEventListener('click', cargarCitas);

window.addEventListener('load', () => {
    cargarDoctores();
    cargarPacientes();
    cargarCitas();
});
