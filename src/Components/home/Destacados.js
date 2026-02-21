import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./Destacados.css";

const imageUrls = [
    "/images/destacados/1.jpg",
    "/images/destacados/2.jpg",
    "/images/destacados/3.jpg",
    "/images/destacados/4.jpg",
    "/images/destacados/5.jpg",
    "/images/destacados/6.jpg",
    "/images/destacados/7.jpg",
    "/images/destacados/8.jpg",
    "/images/destacados/9.jpg"
];
const redirectToEvento = () => {
    window.open("https://laofieventos.odoo.com/event/powerful-women-tribute-2025-17/register", "_blank"); // Reemplaza con tu URL
};
const RecognitionCarousel = () => {
    return (
        <div className="carousel-container">
            <h2 className="carousel-title">
                "Integrity Business & Community - Integrity BC" entrega reconocimientos a <span>LAOFI.WORK</span>
            </h2>
            <div className="carousel-wrapper">
                <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false}>
                    {imageUrls.map((url, index) => (
                        <div key={index} onClick={redirectToEvento} style={{ cursor: "pointer" }}>
                            <img
                                src={url}
                                alt={`Reconocimiento ${index + 1}`}
                                className="carousel-image"
                                onError={() => console.error("Error cargando imagen: ", url)}
                                onLoad={() => console.log("Imagen cargada correctamente:", url)}
                            />            </div>
                    ))}
                </Carousel>
                <div className="evento-link-container">
                    <a
                        href="https://laofieventos.odoo.com/event/powerful-women-tribute-2025-17/register"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="evento-link-button"
                    >
                        Conoce más del evento
                    </a>
                </div>
            </div>
        </div>
    );
};

export default RecognitionCarousel;
