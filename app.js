let numeroSecreto = 0;
let intentos = 0;
let listaNumerosGenerados = [];
let numeroMaximo = 3;

/*function intentoDeUsuario() {
    alert("Hicimos click en el botón");
    return;
}*/

function asignarTextoElemento(elemento, texto) {
   let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto; 
    return;
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
    if (numeroUsuario === numeroSecreto){
        asignarTextoElemento("p", `¡Acertaste el número secreto! Lo hiciste en ${intentos} ${intentos == 1 ? "vez" : "veces"}.`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        //El usuario no acertó.
        asignarTextoElemento("p", (numeroUsuario > numeroSecreto ? "El número secreto es menor" : "El número secreto es mayor"));
    }
     
    intentos++;
    limpiarCaja();
    return;
}

function limpiarCaja() {
    document.querySelector("#valorUsuario").value = "";
}

function condicionesIniciales(){
asignarTextoElemento("h1", "Juego del número secreto");
asignarTextoElemento("p", `Ingresa un número del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}

function nuevoJuego() {
    //limpiar la caja
    limpiarCaja();
    //reestablecer condiciones iniciales
    condicionesIniciales();
    //deshabilitar botón de nuevo juego
    document.getElementById("reiniciar").setAttribute("disabled", "true");
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosGenerados);
    //Si la lista ya tiene 10 numeros, vaciar lista.
    if (listaNumerosGenerados.length == numeroMaximo){
        listaNumerosGenerados = [];
        listaNumerosGenerados.push(numeroGenerado);
        return numeroGenerado;
    }
    //Si el número generado ya está en la lista genera un nuevo número secreto.
    else if (listaNumerosGenerados.includes(numeroGenerado)){
    return generarNumeroSecreto();
    } 
    //Sino genera un número y "empújalo" dentro de la lista y devuelve el número generado.
    else {
        listaNumerosGenerados.push(numeroGenerado);
        return numeroGenerado;
        }
}

condicionesIniciales();