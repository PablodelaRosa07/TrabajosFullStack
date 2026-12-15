const API = 'http://localhost:3000/api/juegos';

const cajaError = document.getElementById('error');
const formulario = document.getElementById('formulario');
const total = document.getElementById('total');
const tbody = document.getElementById('juegos');

function mostrarError(mensaje) {
  cajaError.textContent = mensaje;
  cajaError.classList.remove('d-none');
}

function ocultarError() {
  cajaError.classList.add('d-none');
}

function celda(texto) {
  const td = document.createElement('td');
  td.textContent = texto; 
  return td;
}

async function cargar() {
  try {
    const respuesta = await fetch(API);
    if (!respuesta.ok) throw new Error('Respuesta no válida');
    const juegos = await respuesta.json();

    ocultarError();
    total.textContent = `Total: ${juegos.length} juegos`;
    tbody.innerHTML = '';

    for (const juego of juegos) {
      const tr = document.createElement('tr');
      tr.append(celda(juego.titulo), celda(juego.plataforma), celda(`${juego.precio} €`));

      const tdBoton = document.createElement('td');
      const boton = document.createElement('button');
      boton.className = 'btn btn-danger btn-sm';
      boton.textContent = 'Borrar';
      boton.dataset.id = juego._id;
      tdBoton.append(boton);
      tr.append(tdBoton);

      tbody.append(tr);
    }
  } catch (error) {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)');
  }
}

// Añadir: POST con el cuerpo en JSON
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(formulario));

  try {
    const respuesta = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });

    if (respuesta.status === 201) {
      formulario.reset();
      ocultarError();
      cargar();
    } else {
      const cuerpo = await respuesta.json();
      mostrarError(cuerpo.error);
    }
  } catch (error) {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)');
  }
});

tbody.addEventListener('click', async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  if (!confirm('¿Seguro que quieres borrar este juego?')) return;

  try {
    const respuesta = await fetch(`${API}/${id}`, { method: 'DELETE' });
    if (respuesta.status === 204) {
      cargar();
    } else {
      const cuerpo = await respuesta.json();
      mostrarError(cuerpo.error);
    }
  } catch (error) {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)');
  }
});

cargar();
