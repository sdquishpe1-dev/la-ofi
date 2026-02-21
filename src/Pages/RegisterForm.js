import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, sendEmailVerification, getAuth } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import appFirebase from '../Firebase/Firebase';
import './RegisterForm.css';
import logor from '../images/Logo5.png'
import VerifyEmailForm from '../Components/verifyEmailForm';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// Initialize Firestore and Auth
const db = getFirestore(appFirebase);
const auth = getAuth(appFirebase);

const RegisterForm = ({ handleTabChange }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [registerForm, setRegisterForm] = useState({
    name: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    cedula: '',
    ruc: '',
  });

  const [isModalOpen, setIsModalOpen] = useState(false); // Estado para controlar la visibilidad del modal
  const navigate = useNavigate();

  const handleRegisterChange = (e) => {
    const { id, value, type, checked } = e.target;
    setRegisterForm(prevForm => ({
      ...prevForm,
      [id]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      toast.error("Las contraseñas no coinciden");

      return;
    }

    try {
      // Crear usuario con correo y contraseña
      const credentials = await createUserWithEmailAndPassword(auth, registerForm.email, registerForm.password);

      // Enviar verificación por correo
      await sendEmailVerification(credentials.user);

      // Guardar datos del usuario en Firestore
      await setDoc(doc(db, 'usuarios', credentials.user.uid), {
        userId: credentials.user.uid,
        email: credentials.user.email,
        name: registerForm.name,
        lastName: registerForm.lastName,
        cedula: registerForm.cedula,
        ruc: registerForm.ruc,
        lastConnection: new Date().toISOString()
      });

      // Cambiar a la pestaña de verificación de email
      handleTabChange('verifyEmail');

    } catch (error) {
      toast.error("Error al registrar el usuario.");

      console.log('Error al registrar el usuario: ' + error.message);
    }
  };


  const showAgreementPopup = () => {
    setIsModalOpen(true); // Abrir el modal
  };

  const closeAgreementPopup = () => {
    setIsModalOpen(false); // Cerrar el modal
  };

  const handleAgree = () => {
    setRegisterForm(prevForm => ({ ...prevForm, agreementAccepted: true }));
    closeAgreementPopup(); // Cierra el modal
  };

  return (
    <div className="register-container">
                  <ToastContainer />
                  

      <img src={logor} alt='logor' className="logor" />

      <form className="form-container-reg" onSubmit={handleRegisterSubmit}>
        <div className="floating-label2">
          <input
            id="name"
            type='text'
            placeholder=" "
            value={registerForm.name}
            onChange={handleRegisterChange}
            required
          />
          <label htmlFor="nombre">Nombre</label>
        </div>

        <div className="floating-label2">
          <input
            id="lastName"
            placeholder=" "
            value={registerForm.lastName}
            onChange={handleRegisterChange}
            required
          />
          <label htmlFor="apellido">Apellido</label>
        </div>

        <div className="floating-label2">
          <input
            id="email"
            type="email"
            placeholder=" "
            value={registerForm.email}
            onChange={handleRegisterChange}
            required
          />
          <label htmlFor="email">Email</label>
        </div>

        <div className="floating-label2">
          <input
            id="password"
            type="password"
            placeholder=" "
            value={registerForm.password}
            onChange={handleRegisterChange}
            required
          />
          <label htmlFor="password">Contraseña</label>
        </div>

        <div className="floating-label2">
          <input
            id="confirmPassword"
            type="password"
            placeholder=" "
            value={registerForm.confirmPassword}
            onChange={handleRegisterChange}
            required
          />
          <label htmlFor="confirmPassword">Confirmar Contraseña</label>
        </div>

        <div className="floating-label2">
          <input
            id="cedula"
            placeholder=" "
            value={registerForm.cedula}
            onChange={handleRegisterChange}
            required
          />
          <label htmlFor="cedula">Cédula</label>
        </div>

        <div className="floating-label2">
          <input
            id="ruc"
            placeholder=" "
            value={registerForm.ruc}
            onChange={handleRegisterChange}
            required
          />
          <label htmlFor="ruc">RUC</label>
        </div>






        <div className="registarse">
          <button type="button" className="btn-reg" onClick={handleRegisterSubmit}>
            Registrarse
          </button>
        </div>
      </form>



      {/* Información para cambiar entre registro e inicio de sesión */}
      <div className="info-message">
        ¿Ya tienes una cuenta?
        <span className="clickable" onClick={() => handleTabChange('login')}> Inicia sesión aquí.</span>
      </div>
      {/* <span className="clickable" onClick={() => handleTabChange('verifyEmail')}> Ir a Verificación</span> */}

    </div>
  );
};

export default RegisterForm;