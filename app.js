// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];
function agregarAmigo (){
let inputNombre = document.getElementById('amigo');
let nombre = inputNombre.value.trim();
if (nombre === '') {
        alert('Por favor, ingresa un nombre.');
        return;
    }
amigos.push(nombre)
const listaAmigosUI = document.getElementById('listaAmigos');
const nuevoElemento = document.createElement('li');
nuevoElemento.textContent = nombre;
listaAmigosUI.appendChild(nuevoElemento);
inputNombre.value = '';
const resultadoUI = document.getElementById('resultado');
resultadoUI.innerHTML = '';
}

function sortearAmigo() {
    const resultadoUI = document.getElementById('resultado');
    resultadoUI.innerHTML = '';
    if (amigos.length === 0) {
        alert('Por favor, añade al menos un nombre para el sorteo.');
        return;
    };
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];
    const mensaje = document.createElement('li');
    mensaje.textContent = `¡Tu amigo secreto es: ${amigoSecreto}!`;
    resultadoUI.appendChild(mensaje);
};