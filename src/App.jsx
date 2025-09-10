import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TarjetaUsuario from './components/TarjetaUsuario'; 
import NoImage from './assets/NoImage.png';
import Contactos from './components/Contactos'; 


function App() { 
  return ( 
    <div> 
      <h1>📇 Agenda de Contactos</h1> 
      <Contactos /> 
    </div> 
  ); 
} 

export default App
