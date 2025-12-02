import React from 'react';
function Titulo(props){
    return(
        <div>
            <h1>Juego Anitapp.¿Has adivinado el número?</h1>
            <hr/>
            <img style={{width:props.sizeImg}} src={'./iconopregunta.png'}alt="logo"></img>
        </div>
            

    ) 
}

export default Titulo;