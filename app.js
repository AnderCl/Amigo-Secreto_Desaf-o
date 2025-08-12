// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
const amigos = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre.");
        return;
    }

    if (amigos.includes(nombre)) {
        alert("Este nombre ya fue añadido.");
        return;
    }

    amigos.push(nombre);
    actualizarListaAmigos();
    input.value = ""; // Limpiar el campo
}

function actualizarListaAmigos() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((nombre) => {
        const li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Debes añadir al menos 2 amigos para hacer el sorteo.");
        return;
    }

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    const asignaciones = generarAsignaciones(amigos);

    asignaciones.forEach(([amigo, secreto]) => {
        const li = document.createElement("li");
        li.textContent = `${amigo} → ${secreto}`;
        resultado.appendChild(li);
    });
}

function generarAsignaciones(amigos) {
    const copia = [...amigos];
    let asignados = [];

    do {
        asignados = [...copia].sort(() => Math.random() - 0.5);
    } while (!asignacionValida(amigos, asignados));

    return amigos.map((amigo, i) => [amigo, asignados[i]]);
}

function asignacionValida(original, asignados) {
    for (let i = 0; i < original.length; i++) {
        if (original[i] === asignados[i]) {
            return false;
        }
    }
    return true;
}