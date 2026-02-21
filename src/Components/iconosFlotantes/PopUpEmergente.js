import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PopUp.css';

const PopupEmergente = ({ mostrar, onCerrar, rutaCTA, duration = 3000 }) => {
   const navigate = useNavigate();

  useEffect(() => {
    if (mostrar) {
      const timer = setTimeout(() => {
        onCerrar();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [mostrar, onCerrar, duration]);

  if (!mostrar) return null;

  const handleClickCTA = () => {
    localStorage.setItem('verify', 'true');
    localStorage.setItem('url', '/crear-perfil-negocio');
    onCerrar();
    navigate('/login');
  };

  return (
    <div className="popup-overlay">
      <div className="popup-tarjeta">
        <button className="cerrar-btn" onClick={onCerrar} aria-label="Cerrar popup">
          &times;
        </button>
        <h2>Novedad de LaOfi.work</h2>
        <p>Crea tus servicios y comienza a crecer con nosotros.</p>
        <button className="cta-btn" onClick={handleClickCTA}>
          Crear mi servicio
        </button>
        <div className="progress-bar" style={{ animationDuration: `${duration}ms` }}></div>
      </div>
    </div>
  );
};

export default PopupEmergente;
