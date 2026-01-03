let ptosNos = 0;
let ptosEllos = 0;
const LIMITE = 30;

function sumar(equipo) {
    if (equipo === 'nos') {
        if (ptosNos < LIMITE) ptosNos++;
    } else {
        if (ptosEllos < LIMITE) ptosEllos++;
    }
    actualizarTablero();
    verificarGanador();
}

function restar(equipo) {
    if (equipo === 'nos') {
        if (ptosNos > 0) ptosNos--;
    } else {
        if (ptosEllos > 0) ptosEllos--;
    }
    actualizarTablero();
}

function actualizarTablero() {
    // Actualizar Números
    document.getElementById('score-nos').innerText = ptosNos;
    document.getElementById('score-ellos').innerText = ptosEllos;

    // Actualizar Texto Buenas/Malas
    const statusNos = document.getElementById('status-nos');
    const statusEllos = document.getElementById('status-ellos');

    // Lógica Truco Argentino: Hasta 15 son Malas, desde 16 son Buenas
    statusNos.innerText = ptosNos < 15 ? "MALAS" : "BUENAS";
    statusEllos.innerText = ptosEllos < 15 ? "MALAS" : "BUENAS";

    // Colorcito rojo si son buenas (opcional, lo dejamos gris por ahora para mantener estilo dark)
    statusNos.style.color = ptosNos >= 15 ? "#00ff88" : "#555";
    statusEllos.style.color = ptosEllos >= 15 ? "#00ccff" : "#555";
}

function verificarGanador() {
    if (ptosNos >= LIMITE) {
        mostrarVictoria("¡GANAMOS NOSOTROS!");
    } else if (ptosEllos >= LIMITE) {
        mostrarVictoria("¡GANARON ELLOS!");
    }
}

function mostrarVictoria(mensaje) {
    document.getElementById('texto-ganador').innerText = mensaje;
    document.getElementById('modal-ganador').classList.remove('oculto');
    // Efecto de vibración en el celu (si soporta)
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}

function reiniciar() {
    ptosNos = 0;
    ptosEllos = 0;
    document.getElementById('modal-ganador').classList.add('oculto');
    actualizarTablero();
}