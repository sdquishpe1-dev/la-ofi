import React, { useEffect, useState } from 'react';
import './Servicios.css';
import * as FaIcons from 'react-icons/fa';
import Navbar from '../Components/NavBarAirbnbStyle';
import Footer from '../Components/footer';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../Firebase/Firebase';
import chilaleyLogo from '../img/logochilaley.png';
import logoDefault from '../img/marca2.jpg';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import NavbarMobileVersion from '../Components/NavBar/NavBarMobileVersion';
const settingsServicios = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 4,
                arrows: true,
            },
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 3,
                arrows: false,
                swipeToSlide: true,
            },
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 2,
                arrows: false,
                swipeToSlide: true,
            },
        },
    ],
};
const settingsMarcas = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 4,
                arrows: true,
            },
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 3,
                arrows: false,
                swipeToSlide: true,
            },
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 2,
                arrows: false,
                swipeToSlide: true,
            },
        },
    ],
};

const settingsGenerales = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 3,
                arrows: true,
            },
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
                arrows: false,
                swipeToSlide: true,
            },
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                arrows: false,
                swipeToSlide: true,
            },
        },
    ],
};


const proyectos = [
    { icon: <FaIcons.FaChair />, nombre: 'Servicios de Comida', rating: 3.7, reviews: '1k+', precio: '$1,890' },
    { icon: <FaIcons.FaBroom />, nombre: 'Limpieza del Hogar', rating: 4.5, reviews: '314k+', precio: '$85' },
    { icon: <FaIcons.FaHardHat />, nombre: 'Servicios de Construccion', rating: 4.7, reviews: '613k+', precio: '$594' },
    { icon: <FaIcons.FaTv />, nombre: 'Servicios de Reparaciones Instalaciones', rating: 4.2, reviews: '48k+', precio: '$380' },
    { icon: <FaIcons.FaTv />, nombre: 'Reparación de Electrodomésticos', rating: 4.7, reviews: '274k+', precio: '$824' },
    { icon: <FaIcons.FaBug />, nombre: 'Control de Plagas', rating: 4.8, reviews: '317k+', precio: '$186' },
    { icon: <FaIcons.FaTint />, nombre: 'Canaletas', rating: 4.0, reviews: '221k+', precio: '$575' },
    { icon: <FaIcons.FaWrench />, nombre: 'Servicios de Plomería', rating: 4.4, reviews: '265k+', precio: '$210' },
];

const marcas = [
    { nombre: 'Chilaley', descripcion: 'AJÍ AL ESTILO MANABA', logo: chilaleyLogo },
    { nombre: 'Cachago', descripcion: 'Confección textil y artesanía', logo: logoDefault },
    { nombre: 'FixPro', descripcion: 'Servicios de mantenimiento', logo: logoDefault },
    { nombre: 'CleanSpace', descripcion: 'Expertos en limpieza', logo: logoDefault }
];

const imagenes = [
    'https://plus.unsplash.com/premium_photo-1661758946219-dcf3e31e557d?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://plus.unsplash.com/premium_photo-1728457508551-8973fedacaa4?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'https://plus.unsplash.com/premium_photo-1661645630542-bafa70898f3c?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
];

export default function AppServicios() {
    const [index, setIndex] = useState(0);
    const [servicios, setServicios] = useState([]);

    useEffect(() => {
        const fetchServicios = async () => {
            const querySnapshot = await getDocs(collection(db, 'categorias'));
            const data = querySnapshot.docs.map(doc => {
                const { label, icon } = doc.data();

                // Buscar dinámicamente el ícono usando FaIcons
                const Icon = FaIcons[icon] || FaIcons.FaTools;

                return {
                    label,
                    icon: <Icon />
                };
            });
            setServicios(data);
        };

        fetchServicios();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % imagenes.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const [isDarkMode, setIsDarkMode] = useState(() => {
        try {
            const saved = localStorage.getItem('darkMode');
            if (saved !== null) {
                const parsed = JSON.parse(saved);
                if (typeof parsed === 'boolean') return parsed;
            }
        } catch (error) {
            console.warn('Error leyendo localStorage darkMode:', error);
        }

        const prefersDark = typeof window !== 'undefined' && window.matchMedia
            ? window.matchMedia('(prefers-color-scheme: dark)').matches
            : false;

        const hour = new Date().getHours();
        const isNight = hour >= 19 || hour < 6;

        return prefersDark || isNight;
    });

    useEffect(() => {
        localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
        document.body.classList.toggle('dark-mode', isDarkMode);
    }, [isDarkMode]);

    const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

    return (
        <div className="app-servicios">
            <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
            <NavbarMobileVersion isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
            <div className="slider-servicios" style={{ backgroundImage: `url(${imagenes[index]})` }}>
                <div className="overlay-servicios">
                    <h1>Encuentra los mejores Servicios en tu zona</h1>
                    <div className="buscador-servicios">
                        <input type="text" placeholder="¿En qué te ayudamos?" />
                        <button>🔍</button>
                    </div>
                </div>
            </div>

            <div className="servicios-area">
                <h2>Servicios</h2>
                <Slider {...settingsServicios} className="carousel-servicios">
                    {servicios.map((s, i) => (
                        <div key={i} className="servicio-item">
                            <div className="icono-servicio">{s.icon}</div>
                            <span>{s.label}</span>
                        </div>
                    ))}
                </Slider>
            </div>

            <div className="proyectos-area">
                <h2>Proyectos populares cerca de ti</h2>
                <Slider {...settingsGenerales} className="carousel-proyectos">
                    {proyectos.map((p, i) => (
                        <div key={i} className="card-proyecto">
                            <div className="titulo-proyecto">
                                <span className="icono-servicio">{p.icon}</span> {p.nombre}
                            </div>
                            <div className="rating-proyecto">
                                {p.rating} ({p.reviews}) | desde {p.precio}
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>

            <div className="destacados-area">
                <h2>Marcas destacadas</h2>
                <Slider {...settingsMarcas} className="carousel-marcas">
                    {marcas.map((m, i) => (
                        <div key={i} className="card-marca">
                            <img src={m.logo} alt={m.nombre} />
                            <h3>{m.nombre}</h3>
                            <p>{m.descripcion}</p>
                        </div>
                    ))}
                </Slider>
            </div>            <Footer />
        </div>
    );
}