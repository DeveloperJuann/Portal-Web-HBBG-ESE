// 1. Menú responsive
document.querySelector('.menu-btn').addEventListener('click', () => {
  document.querySelector('.nav-menu').classList.toggle('show');
});


// 2. Cargar horarios desde el backend
async function cargarHorarios() {
  try {
    const res = await fetch('http://localhost:8081/api/horarios');
    const data = await res.json();

    const lista = document.getElementById('lista-horarios');
    if (!lista) return; // Evita errores si la sección no existe

    lista.innerHTML = '';

    data.forEach(h => {
      const li = document.createElement('li');
      li.textContent = `${h.servicio} – ${h.dia} (${h.hora})`;
      lista.appendChild(li);
    });
  } catch (err) {
    console.error('Error cargando horarios:', err);
  }
}


// 3. Manejo del formulario de citas
const formCita = document.getElementById('form-cita');
const respuestaCita = document.getElementById('respuesta-cita');

if (formCita) {
  formCita.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(formCita);
    const datos = {
      nombre: formData.get('nombre'),
      documento: formData.get('documento'),
      servicio: formData.get('servicio'),
      fecha: formData.get('fecha'),
      hora: formData.get('hora')
    };

    try {
      const res = await fetch('http://localhost:8081/api/citas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
      });

      const data = await res.json();

      if (!res.ok) {
        respuestaCita.textContent = data.mensaje || 'Error al registrar la cita.';
        respuestaCita.style.color = 'red';
      } else {
        respuestaCita.textContent = data.mensaje;
        respuestaCita.style.color = 'green';
        formCita.reset();
      }
    } catch (err) {
      console.error(err);
      respuestaCita.textContent = 'Error de conexión con el servidor.';
      respuestaCita.style.color = 'red';
    }
  });
}


// 4. Ejecutar funciones cuando cargue la página
document.addEventListener('DOMContentLoaded', () => {
  cargarHorarios(); // Cargar horarios al iniciar
});


