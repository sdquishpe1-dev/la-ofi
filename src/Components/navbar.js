import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAuth, signOut } from 'firebase/auth';
import { getFirestore, doc, onSnapshot, getDoc } from 'firebase/firestore';
import appFirebase from '../Firebase/Firebase';
import Logo from '../images/Logo.png';
import Letras from '../images/letras.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faMoneyBill, faWallet, faCalendarAlt, faComments, faSignOutAlt, faSitemap, faUserGroup } from '@fortawesome/free-solid-svg-icons';
import './navbar.css';
import emailjs from 'emailjs-com'; // Importar emailjs


const avatarsMap = {
  userAvatar1: require('../images/1.png'),
  userAvatar2: require('../images/2.png'),
  userAvatar3: require('../images/3.png'),
  userAvatar4: require('../images/4.png'),
  userAvatar5: require('../images/5.png'),
  userAvatar6: require('../images/6.png'),
  userAvatar7: require('../images/7.png'),
  userAvatar8: require('../images/8.png'),
};

const db = getFirestore(appFirebase);
const auth = getAuth();

const Navbar = () => {
  const [avatarName, setAvatarName] = useState('userAvatar1');
  const [showMenu, setShowMenu] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [userName, setUserName] = useState('');
  const [role, setRole] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);


  const getAvatarSrc = (avatarName) => avatarsMap[avatarName] || avatarsMap.userAvatar1;
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUsuario(user);
        const userDocRef = doc(db, 'usuarios', user.uid);

        // Escuchar cambios en tiempo real usando onSnapshot
        const unsubscribeSnapshot = onSnapshot(userDocRef, (doc) => {
          if (doc.exists()) {
            const data = doc.data();
            setRole(data.role);
            setUserName(data.name || '');
            setAvatarName(data.avatar || 'userAvatar1');
          } else {
            console.log('No such document!');
          }
        });

        // Limpieza de la suscripción
        return () => unsubscribeSnapshot();
      } else {
        setUsuario(null);
        setRole('');
        setUserName('');
        setAvatarName('userAvatar1');
      }
    });

    // Limpieza de la suscripción
    return () => unsubscribe();
  }, [auth, db]);

  const toggleMenu = () => setShowMenu(!showMenu);
  const toggleUserMenu = () => setUserMenuOpen(!userMenuOpen);

  const handleClickOutside = (event) => {
    if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
      setUserMenuOpen(false);
    }
  };
  const [providerForm, setProviderForm] = useState({
    companyName: '',
    ruc: '',
    phone_em: '',
    city: '',
    sector: '',
    parish: '',
    mainStreet: '',
    secondaryStreet: '',
    number_em: '',
    postalCode: '',
    reference: '',
  });
  const [errors, setErrors] = useState({});

  const handleButtonClick = () => {
    setIsModalOpen(true);  // Abre el modal al hacer clic en el botón
  };

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);  // Alterna la visibilidad del modal
  };

  const handleProviderChange = (e) => {
    const { id, value } = e.target;
    setProviderForm({
      ...providerForm,
      [id]: value,
    });
  };

  const handleProviderSubmit = (e) => {
    e.preventDefault(); // Evita el envío automático del formulario

    // Crear una copia del formulario actual
    let newErrors = {};

    // Lista de campos requeridos
    const requiredFields = [
      "companyName",
      "ruc",
      "phone_em",
      "city",
      "sector",
      "parish",
      "mainStreet",
      "secondaryStreet",
      "number_em",
      "postalCode",
      "reference"
    ];

    // Validar que no estén vacíos
    requiredFields.forEach(field => {
      if (!providerForm[field] || providerForm[field].trim() === "") {
        newErrors[field] = "Este campo es obligatorio";
      }
    });

    // Si hay errores, actualizar el estado y no enviar
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Si no hay errores, enviar el formulario
    sendProviderEmail();
  };



  const closeModal = () => {
    setIsModalOpen(false);

    // Redirige al login si el usuario no está autenticado
    if (role === null) {
      navigate("/login");
    }
  };
  const closModalsec = () => {
    setIsModalOpen(false);
  }
  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = () => {
    signOut(auth);
    setUserMenuOpen(false);
  };

  const handleProfileClick = () => {
    setUserMenuOpen(false);
    navigate('/myprofile');
  };

  const commonLinks = (
    <>
      <Link to="https://laofieventos.odoo.com/" target="_blank" rel="noopener noreferrer">Eventos</Link>
      <Link to="https://edu-laofi-academy.odoo.com/home-academy" target="_blank" className='community_navbar'>Academia</Link>
      <Link to="/portal-recargas" className='membresias'>Membresías</Link>
      <Link to="#" onClick={handleButtonClick} className='frase_navbar'>
        <strong>Pon tu espacio</strong>
      </Link>    </>

  );

  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false); // Modal de confirmación

  const toggleConfirmationModal = () => {
    setIsConfirmationModalOpen(!isConfirmationModalOpen); // Abre o cierra el modal de confirmación
  };


  const sendProviderEmail = (providerDetails) => {
    const message = [
      `Nombre de la empresa: ${providerDetails.companyName}`,
      `RUC: ${providerDetails.ruc}`,
      `Teléfono: ${providerDetails.phone_em}`,
      `Ciudad: ${providerDetails.city}`,
      `Sector: ${providerDetails.sector}`,
      `Parroquia: ${providerDetails.parish}`,
      `Calle principal: ${providerDetails.mainStreet}`,
      `Calle secundaria: ${providerDetails.secondaryStreet}`,
      `Número de teléfono/em: ${providerDetails.number_em}`,
      `Código postal: ${providerDetails.postalCode}`,
      `Referencia: ${providerDetails.reference}`
    ].join('\n');  // Unir todos los elementos del array en un solo string, separado por saltos de línea

    // Enviar el mensaje usando emailjs
    emailjs.send(
      'service_weot8z6', // Reemplaza con tu service ID
      'template_6p6g49j', // Reemplaza con tu template ID
      { message },
      'rQVGkHAuA0UsUrEo9' // Reemplaza con tu user ID de EmailJS  
    )
      .then((response) => {
        console.log('Correo enviado exitosamente', response);

        // Cierra el modal de formulario
        setIsModalOpen(false);

        // Muestra el modal de confirmación
        setIsConfirmationModalOpen(true);
      })
      .catch((error) => {
        console.error('Error al enviar el correo', error);
      });
  };

  const userMenu = (
    <div className={`dropdown-menu ${userMenuOpen ? 'open' : ''}`}>
      <h3 className="menu-header"> Mi Cuenta</h3>
      <button className="dropdown-button" onClick={handleProfileClick}>
        <FontAwesomeIcon icon={faUser} />&nbsp;  Perfil
      </button>
      {role === 'admin' && (
        <>
          <Link to="/create-coin-package">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faMoneyBill} />&nbsp; Crear Paquete de Monedas
            </button>
          </Link>
          <Link to="/verficarCoinsComprados">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faSitemap} />&nbsp; Verificar Compras
            </button>
          </Link>
          <Link to="/Reservas_Admin">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faCalendarAlt} /> &nbsp;Reservas
            </button>
          </Link>
          <Link to="/space">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faSitemap} />&nbsp; Pon tu espacio
            </button>
          </Link>
          <Link to="/users">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faUserGroup} /> &nbsp;Usuarios
            </button>
          </Link>
          <Link to="/Busquedas">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faCalendarAlt} /> &nbsp;Busquedas
            </button>
          </Link>
        </>
      )}
      {role === 'user' && (
        <>
          <Link to="/coin-purchase">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faWallet} />&nbsp; Monedero
            </button>
          </Link>
          <Link to="/reservasRealizadas">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faCalendarAlt} /> &nbsp;Mis Reservas
            </button>
          </Link>
          <Link to="/coin-purchase">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faComments} /> &nbsp;Comentarios
            </button>
          </Link>
        </>
      )}
      {role === 'prov' && (
        <>
          <Link to="/coin-purchase">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faWallet} /> &nbsp;Monedero
            </button>
          </Link>
          <Link to="/Reservas_Admin">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faCalendarAlt} /> &nbsp;Reservas
            </button>
          </Link>
          <Link to="/space">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faSitemap} />&nbsp; Pon tu espacio
            </button>
          </Link>
          <Link to="/coin-purchase">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faComments} />&nbsp; Comentarios
            </button>
          </Link>
          <Link to="/users">
            <button className="dropdown-button">
              <FontAwesomeIcon icon={faUserGroup} /> &nbsp;Clientes
            </button>
          </Link>
        </>
      )}
      <button className="dropdown-button" onClick={handleSignOut}>
        <FontAwesomeIcon icon={faSignOutAlt} />&nbsp; Cerrar sesión
      </button>
    </div>
  );
  return (
    <div className={`navbar-container ${isScrolled ? 'scrolled' : ''}`}>
      <div className="hamburger" onClick={toggleMenu}>
        <i className="fi fi-rr-menu-burger"></i>
      </div>

      <div className={`menu ${showMenu ? 'show' : ''}`}>
        <div className="navbar">
          <div className="item1">
            <Link to="/">
              <img className="logo-img" src={Logo} alt="Logo" />
            </Link>
            <img className="logo-img2" src={Letras} alt="Logo" />
          </div>
          <div className="item2">
            {role === 'admin' || role === 'user' || role === 'prov' ? commonLinks : commonLinks}
          </div>

          {!usuario ? (
            <div className="item3-button">
              <Link to="/login">
                <button>Inicia sesión</button>
              </Link>
            </div>
          ) : (
            <div className="item3" ref={userMenuRef}>
              <div className="user-info" onClick={toggleUserMenu} style={{ cursor: 'pointer' }}>
                <div className="avatar-container">
                  <img
                    src={getAvatarSrc(avatarName)}
                    alt="Avatar"
                    className="avatar-image"
                  />
                </div>
                <div className="user-details">
                  <span className="user-name">{userName}</span>
                  <small className="user-email">{usuario.email}</small>
                </div>
              </div>
              {userMenuOpen && userMenu}
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-prov" onClick={toggleModal}> {/* Cierra el modal si se hace clic fuera */}
          <div className="modal-content-prov" onClick={(e) => e.stopPropagation()}>

            {/* Encabezado con título y botón de cierre */}
            <div className="modal-header">
              <button className="btn-close" onClick={toggleModal}>✖</button>
              <h4 className='titulo_form_prov'>Información para ser Anfitrión</h4>
            </div>

            <div className="modal-body">
              <form className='form_n_prov' onSubmit={handleProviderSubmit}>
                {[
                  { id: "companyName", label: "Razón Social" },
                  { id: "ruc", label: "RUC" },
                  { id: "phone_em", label: "Teléfono" },
                  { id: "city", label: "Ciudad" },
                  { id: "sector", label: "Sector" },
                  { id: "parish", label: "Parroquia" },
                  { id: "mainStreet", label: "Calle Principal" },
                  { id: "secondaryStreet", label: "Calle Secundaria" },
                  { id: "number_em", label: "Número" },
                  { id: "postalCode", label: "Código Postal" }
                ].map(({ id, label }) => (
                  <div key={id} className="input-group">
                    <input id={id} placeholder=" " value={providerForm[id]} onChange={handleProviderChange} required />
                    <label htmlFor={id}>{label}</label>
                    {errors[id] && <p className="error-message">{errors[id]}</p>}
                  </div>
                ))}

                <div className="input-group">
                  <textarea id="reference" placeholder=" " value={providerForm.reference} onChange={handleProviderChange} required />
                  <label htmlFor="reference">Referencia</label>
                  {errors.reference && <p className="error-message">{errors.reference}</p>}
                </div>

                {/* Botón de guardar */}
                <div className="button-group">
                  <button type="submit" className="btn-submit" onClick={sendProviderEmail}>Guardar</button>
                </div>
              </form>
            </div>

          </div>
        </div>
      )}


      {isConfirmationModalOpen && (
        <div className="modal-prov">
          <div className="modal-content-prov">
            <h4 className="titulo_form_prov">¡Gracias por tu información!</h4>
            <p>Un administrador se contactará contigo pronto.</p>
            <div className="button-modal-conf-prov">
              <button type="button" onClick={toggleConfirmationModal} className="btn-close-modal">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

};

export default Navbar;
