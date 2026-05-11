// Intentamos recuperar la lista del localStorage al iniciar
// Si no hay nada, inicializamos con un arreglo vacío
let fila = JSON.parse(localStorage.getItem("turnos")) || [];

// Capturar elementos
const inputNombre = document.getElementById('nombreInput');
const visor = document.querySelector('#visor');
const lista = document.getElementById('listaClientes');
const panelEntrada = document.getElementById('panelEntrada');
const btnPausa = document.getElementById('btnPausa');
const contador = document.getElementById('contador');

// Inicial: visor con "---"
visor.textContent = '---';

// Mostrar datos guardados al iniciar
actualizarLista();

// 1. Anotar (push)
function anotar() {

    let nombre = inputNombre.value.trim();

    if (nombre && !panelEntrada.classList.contains('pausado')) {

        // Verificar si ya existe
        if (fila.includes(nombre)) {
            alert("Ese nombre ya está en la lista");
            return;
        }

        fila.push(nombre);

        inputNombre.value = '';

        actualizarLista();
    }
}

// 2. Atender (shift)
function atender() {

    if (fila.length > 0) {

        let atendido = fila.shift();

        visor.textContent = atendido;

        actualizarLista();

    } else {

        visor.textContent = 'Sin clientes';
    }
}

// 3. Toggle Pausa
function togglePausa() {

    panelEntrada.classList.toggle('pausado');

    if (panelEntrada.classList.contains('pausado')) {

        btnPausa.textContent = 'Reanudar Entrada';

    } else {

        btnPausa.textContent = 'Pausar Entrada';
    }
}

// 4. Actualizar lista
function actualizarLista() {

    lista.innerHTML = '';

    fila.forEach(nombre => {

        let li = document.createElement('li');

        li.textContent = nombre;

        lista.appendChild(li);
    });

    // Actualizar contador
    contador.textContent = fila.length;

    // Guardar en localStorage
    localStorage.setItem("turnos", JSON.stringify(fila));
}

// 5. Reiniciar
function reiniciar() {

    // Preguntar confirmación
    let confirmar = confirm("¿Estás seguro de reiniciar la lista?");

    if (confirmar) {

        fila = [];

        localStorage.removeItem("turnos");

        visor.textContent = '---';

        actualizarLista();
    }
}

// Enter en input para anotar
inputNombre.addEventListener('keypress', function(e) {

    if (e.key === 'Enter') {
        anotar();
    }
});