import React, { useState } from 'react'; 

function TarjetaUsuario({ nombre, ocupacion, foto }) { 
  const [esFavorito, setEsFavorito] = useState(false); 
  const toggleFavorito = () => { 
    setEsFavorito(!esFavorito); 
  }; 

  return ( 
    <div className={`tarjeta ${esFavorito ? 'favorito' : ''}`}> 
      <img src={foto} alt={`Foto de ${nombre}`} /> 
      <h2>{nombre}</h2> 
      <p>{ocupacion}</p> 
      <button onClick={toggleFavorito}> 
        {esFavorito ? '★ Favorito' : '☆ Marcar como favorito'} 
      </button> 
    </div> 
  ); 

} 
export default TarjetaUsuario; 