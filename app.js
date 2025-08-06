let numeroSecreto=0;
let intentos= 1;
let listaNumerosSorteados=[];
let numeroMaximo=5;
//////////////////////////////////////////////
function asignarTextoElemento(elemento,texto){
    let elementoHTML=document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
}
//////////////////////////////////////////////
function verifircarIntento(){
    let numeroDeUsuario= parseInt(document.getElementById("valorUsuario").value);
    
    if (numeroDeUsuario===numeroSecreto){
        asignarTextoElemento("p",`¡Acertaste, felicitaciones! Acertaste el numero en ${intentos} ${intentos===1 ? "vez" : "veces "} 🤩`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    //el usuario no acerto
    }else{
        if(numeroDeUsuario>numeroSecreto){
            asignarTextoElemento("p","El numero es menor!! 🙃");
        }else{
            asignarTextoElemento("p","El numero es mayor!! 🫡");
        }
        intentos++;
        limpiarCaja()
    }
    //
    return;
}
/////////////////////////////////////////////////
function generarNumeroSecreto(){
    let numeroGenerado= Math.floor(Math.random()*5)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //preguntar si ya se sortearon todos los numeros posibles
    if(listaNumerosSorteados.length==numeroMaximo){
        asignarTextoElemento("p","Ya se sortearon todos los números posibles 😅");
        }else{
            //si el numero generado esta incluido en la lista hacer una operacion, si no lo esta, hacer otra
            if(listaNumerosSorteados.includes(numeroGenerado)){
                return generarNumeroSecreto();
            }else{
                listaNumerosSorteados.push(numeroGenerado);
                return numeroGenerado;
            }
        }
}
////////////////////////////////////////////////////
function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";
}
/////////////////////////////////////////////////////
function condicionesIniciales(){
    asignarTextoElemento("h1","Juego del numero secreto 😶‍🌫️");
    asignarTextoElemento("p",`Ingresa un número del 1 al ${numeroMaximo}`);
    //Generar numero aleatorio
    numeroSecreto=generarNumeroSecreto();
    //inicializar el numero de intentos
    intentos=1;
    console.log(numeroSecreto);

}
///////////////////////////////////////////////////////////
function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //condiciones iniciales
    condicionesIniciales();
    //deshabilitar el boton de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");
}

condicionesIniciales();