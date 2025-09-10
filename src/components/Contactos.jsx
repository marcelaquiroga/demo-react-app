import React, { useState, useEffect, use } from 'react'; 
import TarjetaUsuario from './TarjetaUsuario'; 
import NoImage from '../assets/NoImage.png';
import { API_URL } from '../config';

function Contactos() { 
  const [contactos, setContactos] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => { 
    const fetchContactos = async () => { 
      try { 
        const response = await fetch(API_URL); 
        if (!response.ok) { 
          throw new Error('Error al obtener los contactos'); 
        } 
        const data = await response.json(); 
        setContactos(data); 
      } catch (err) { 
        setError(err.message); 
      } finally { 
        setLoading(false); 
      } 
    }; 

    fetchContactos(); 
  }, []); 

  if (loading) { 
    return <div>Cargando...</div>; 
  } 

  if (error) { 
    return <div>Error: {error}</div>; 
  } 

  return ( 
    <div className="lista-contactos"> 
      {contactos.map(contacto => ( 
        <TarjetaUsuario 
          key={contacto.id} 
          nombre={`${contacto.name} ${contacto.lastname}`} 
          email={contacto.email} 
          telefono={contacto.phoneNumber} 
          cumpleaños={contacto.birthday} 
          foto={NoImage} 
        /> 
      ))} 
    </div> 
  ); 
} 
  
export default Contactos;