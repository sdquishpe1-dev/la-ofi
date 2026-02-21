// ProgressCircle.js
import React, { useState, useEffect } from 'react';
import './ProgressCircle.css';
import iconLogo from '../images/Logo.png'; // Asegúrate que la ruta sea correcta

const ProgressCircle = ({ progress,secondaryProgress }) => {
  const [offset, setOffset] = useState(0);
  const[offset2, setOffset2] = useState(0);
  const circumference = 2 * Math.PI * 90; // Circunferencia del círculo
  const circumference2 = 2 * Math.PI * 75; // Circunferencia del círculo

  console.log(progress);
  console.log(secondaryProgress);
  useEffect(() => {
    const progressOffset = circumference - (progress / 100) * circumference;
    const progressOffset2 = circumference2 - (secondaryProgress / 100) * circumference2;
    setOffset2(progressOffset2);
    setOffset(progressOffset);
  }, [progress, secondaryProgress, circumference, circumference2]);

  const circleProgressStyle = {
    strokeDashoffset: offset,
    display: progress <= -43 ? 'none' : 'block', // Oculta el círculo si el progreso es menor o igual a -43
  };
  const circleProgressStyle2 = {
    strokeDashoffset: offset2,
    display:secondaryProgress <= 0? 'none' : 'block', // Oculta el círculo si el progreso es menor o igual a -43
  };
  console.log(offset);  
  console.log(offset2);

  return (
    <div className="circular-progress">
      <svg>


        {/* Círculo de fondo */}
        <circle cx="100" cy="100" r="90" className="circle-bg" />
        <circle cx="80" cy="80" r="70" className="circle-bg2" />

        {/* Círculo de progreso */}
        <circle
          cx="100"
          cy="100"
          r="90"
          className="circle-progress"
          style={circleProgressStyle}
        />

           {/* Círculo 2 */}
           <circle
          cx="80"
          cy="80"
          r="70"
          className="circle-progress2"
          style={circleProgressStyle2}
        />
        
      </svg>
      <div className="progress-content">
        <img src={iconLogo} alt="Logo" className="logo-center" />
      </div>
    </div>
  );
};

export default ProgressCircle;
