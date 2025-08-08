let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;



function AsignarTextoElemento(elemento, texto) {
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
    return;


}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    console.log(intentos);

   console.log(numeroSecreto);
    if (numeroSecreto === numeroDeUsuario) {
        AsignarTextoElemento("p", `Acertaste al número secreto en ${intentos} ${intentos === 1 ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (numeroSecreto > numeroDeUsuario) {
            AsignarTextoElemento("p", "el numero secreto es mayor");
        } else {
            AsignarTextoElemento("p", "el numero secreto es menor");
        }
        intentos++;
        limpiarCaja();
    }
    return;

    


    }


function limpiarCaja() {
document.querySelector("#valorUsuario").value = "";


}




function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() *numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    if (listaNumerosSorteados.length == numeroMaximo) {
        AsignarTextoElemento("p", "No hay más números disponibles para jugar");
    }
        else {

        if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
        
        
        }
        else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
    }
    
}

function condicionesIniciales() {
    AsignarTextoElemento("h1", "juego numero secreto");
    AsignarTextoElemento("p", `indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;



}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
    
}

condicionesIniciales();


