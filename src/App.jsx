import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TarjetaUsuario from './components/TarjetaUsuario'; 
import NoImage from './assets/NoImage.png';


function App() { 
  return ( 
    <div> 
      <h1>¡Hola, React!</h1> 
      <p>Este es mi componente principal.</p> 
      <TarjetaUsuario
        nombre="Juan Pérez" 
        ocupacion="Desarrollador Frontend" 
        foto={NoImage}
      /> 
    </div> 
  ); 
} 

export default App
