import React from 'react';
import Titulo from './Titulo';
import Juego from './juego';
import './App.css';
import './juego.css';



function App(){
  return (
    <div className="App">
      <Titulo sizeImg="100px"/>
      <Juego limite='10' sizeButton='100px' sizeInput='150px' heightInput='40px' colorInput='pink' borderButton='50px' borderInput='50px' marginBottomInput='20px' heightButton='100px' textButton='20px'/>


    </div>

  )
}

export default App;