import React, { useState, useEffect } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { signInWithEmailAndPassword, getAuth, signInWithPopup, signOut, GoogleAuthProvider } from 'firebase/auth'; // Importamos signOut
import { getFirestore, doc, getDoc, updateDoc } from 'firebase/firestore';
import appFirebase from '../Firebase/Firebase';
import './LoginForm.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import RegisterForm from '../Components/RegisterForm';
import VerifyEmailForm from '../Components/verifyEmailForm';
import logo from '../images/Logo.png';

const db = getFirestore(appFirebase);
const auth = getAuth(appFirebase);

const LoginForm = ({ handleTabChange }) => {
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('login');
  const [error, setError] = useState(''); // Estado para manejar el error
  const navigate = useNavigate();

  const handleLoginChange = (e) => {
    const { id, value } = e.target;
    setLoginForm({ ...loginForm, [id]: value });
    setError(''); // Limpiar error al modificar los campos
  };


  useEffect(() => {
    const inputs = document.querySelectorAll('.floating-label2 input');
    inputs.forEach((input) => {
      if (input.value) {
        input.classList.add('filled');
      }
      input.addEventListener('input', () => {
        input.classList.toggle('filled', input.value !== '');
      });
    });
  }, []);

  const handleLoginSubmit = async (e) => {
    e.preventDefault(); // Evitar comportamiento por defecto del formulario

    try {
      const credentials = await signInWithEmailAndPassword(
        auth,
        loginForm.email,
        loginForm.password
      );

      console.log('Usuario autenticado:', credentials.user);

      // Recargar el estado del usuario
      await credentials.user.reload();
      console.log('Estado recargado.');

      // Obtener el usuario actualizado
      const user = auth.currentUser;
      console.log('Usuario después del reload:', user);

      // Verificar si el correo está verificado
      if (!user.emailVerified) {
        console.warn('Correo no verificado. Bloqueando acceso.');
        setError('Correo aún no verificado. Por favor verifica tu correo.');
        //temporizador de 10 segundos para recargar la pagina
        setTimeout(() => {
          window.location.reload();
        }, 6000);

        return; // Detener si el correo no está verificado
      }

      console.log('Correo verificado. Acceso permitido.');
      localStorage.setItem("userEmail", loginForm.email);
      localStorage.setItem("userPassword", loginForm.password);
      // Obtener datos del usuario desde Firestore
      const userDocRef = doc(db, 'usuarios', user.uid);
      const docSnap = await getDoc(userDocRef);

      if (docSnap.exists()) {
        console.log('Datos del usuario obtenidos:', docSnap.data());
        await updateDoc(userDocRef, { lastConnection: new Date().toISOString() });
      }
      // Obtener el valor de 'reservation' desde localStorage
      redirect();

    } catch (error) {
      console.error('Error en inicio de sesión:', error);
      setError('Usuario o contraseña incorrectos.');
    }
  };
  const redirect = () => {
    const verify = localStorage.getItem('verify');
    const url = localStorage.getItem('url');

    if (localStorage.getItem('isClaiming') === 'true') {
      navigate('/procesar-reclamo');
    }
    if (verify === "true" && url) {
      try {
        const pathOnly = new URL(url).pathname;
        navigate(pathOnly);
        localStorage.removeItem('verifiy');
        localStorage.removeItem('url');
      } catch {
        navigate('/');
      }
    } else {
      navigate('/');
    }
  };


  return (
    <div className="login-form-container">
      {activeTab === 'login' ? (
        <form className="form-container-log" onSubmit={handleLoginSubmit}>
          <img src={logo} alt="logo" className="logo" />
          <p className="text-loggin">Tu espacio, Mi espacio</p>

          {error && (
            <div className="fondoError">
              <FontAwesomeIcon className="iconerror" icon={faTriangleExclamation} />
              <p className="error-message">{error}</p>
            </div>
          )}
          <br />

          <div className="floating-label2">
            <input
              id="email"
              type="email"
              value={loginForm.email}
              onChange={handleLoginChange}
              required
              className={error ? 'error' : ''}
              placeholder=""
            />
            <label htmlFor="email">Email</label>
          </div>

          <div className="floating-label2">
            <input
              id="password"
              type="password"
              value={loginForm.password}
              onChange={handleLoginChange}
              required
              className={error ? 'error' : ''}
              placeholder=" "
            />
            <label htmlFor="password">Contraseña</label>
          </div>

          <div className="remember-password">

            <span className="clickable" onClick={() => handleTabChange('olvidasteContrasenia')}> ¿Olvidaste tu contraseña?</span>
          </div>

          <div className="buttonlog">
            <button type='button' className="btn" onClick={handleLoginSubmit}>Iniciar Sesión</button>
          </div>

          <div className="info-message">
            ¿No tienes una cuenta?{' '}

            <span className="clickable" onClick={() => handleTabChange('register')}>Regístrate</span>

          </div>
        </form>
      ) : (
        <RegisterForm handleTabChange={setActiveTab} />
      )}
    </div>
  );
};

export default LoginForm;
