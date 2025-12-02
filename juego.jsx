import React from 'react';



function Juego(props){
    let [numeroUsuario, setNumeroUsuario] = React.useState(0);
    let [numeroVirtual, setNumeroVirtual] = React.useState(Math.floor(Math.random()* props.limite) + 1)

    function comprobarNumeroUsuario(evento){
        setNumeroUsuario(evento.target.value);
    }

    function comprobarNumeroVirtual(){
        if (numeroUsuario == numeroVirtual){
            alert("Has adivinado");
        } if(numeroUsuario > 10){
            alert("El número debe ser menor de 10!")
        } else{
            alert("Has perdido...el número es" + " " + numeroVirtual);
        }
        {
        setNumeroVirtual(Math.floor(Math.random()* props.limite) + 1)
    }
    }
        
        

    return(
        <div>
            <p>Elige un número del 1 al 10</p>
            <input style={{width:props.sizeInput, height:props.heightInput, backgroundColor:props.colorInput, borderRadius:props.borderInput, marginBottom:props.marginBottomInput }} type="number" placeholder="Escribe tu apuesta" min="1" max="10" onChange={comprobarNumeroUsuario}></input>
            <br/>
            <button style={{width:props.sizeButton, borderRadius:props.borderButton, height:props.heightButton, fontSize:props.textButton}} onClick={comprobarNumeroVirtual}>Adivinar</button>
        </div>
    )
}
export default Juego;