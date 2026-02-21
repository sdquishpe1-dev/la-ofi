import React from 'react';
import { Link } from 'react-router-dom';
import { GoogleMap, Marker } from '@react-google-maps/api';
import Navbar from '../components/Navbar';
import NavbarMobileVersion from '../components/NavbarMobileVersion';
import Footer from '../components/Footer';

const mapContainerStyle = {
  width: '100%',
  height: '300px',
};

const VistaPreviaServicio = ({
  isDarkMode,
  toggleDarkMode,
  servicio,
  perfilNegocio,
  userId,
  isLoaded,
  ubicacion,
  darkMapStyle,
}) => {
  const [modalAbierto, setModalAbierto] = React.useState(false);
  const [paqueteSeleccionado, setPaqueteSeleccionado] = React.useState(null);

  const abrirModal = (paquete) => {
    setPaqueteSeleccionado(paquete);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setPaqueteSeleccionado(null);
  };

  const hasUbicacion = ubicacion?.lat && ubicacion?.lng;
  const center = { lat: ubicacion?.lat || 0, lng: ubicacion?.lng || 0 };

  return (
    <>
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <NavbarMobileVersion isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <div className="servicio-detalle-container">
        <div className="detalle-grid">

          {/* Lado izquierdo */}
          <aside className="lado-izquierdo">
            <div className="imagen-servicio-wrapper">
              {servicio.imagenURL ? (
                <img src={servicio.imagenURL} alt={servicio.nombre} className="imagen-servicio" />
              ) : (
                <div className="imagen-placeholder">No hay imagen</div>
              )}
              {perfilNegocio?.fotoURL && (
                <Link to={`/perfil/${userId}`}>
                  <img
                    src={perfilNegocio.fotoURL}
                    alt={perfilNegocio.nombre || 'Perfil'}
                    className="foto-perfil"
                    title={perfilNegocio.nombre || ''}
                  />
                </Link>
              )}
            </div>

            <h1 className="nombre-servicio">{servicio.nombre || 'Nombre del servicio'}</h1>
            <p className="descripcion-servicio">{servicio.descripcion || 'Descripción del servicio...'}</p>
          </aside>

          {/* Lado derecho */}
          <section className="lado-derecho">

            {/* Paquetes */}
            {servicio.paquetes?.length > 0 && (
              <>
                <h3>Paquetes disponibles</h3>
                <div className="paquetes-lista">
                  {servicio.paquetes.map((pqt, i) => (
                    <div key={i} className="paquete-card" onClick={() => abrirModal(pqt)}>
                      <h4>{pqt.nombre}</h4>
                      <p className="precio">
                        ${typeof pqt.precio === 'number' ? pqt.precio.toFixed(2) : parseFloat(pqt.precio).toFixed(2)}
                      </p>
                      <p>
                        {pqt.descripcion?.split('\n').slice(0, 3).map((line, index) => (
                          <React.Fragment key={index}>
                            {line}
                            <br />
                          </React.Fragment>
                        ))}
                        {pqt.descripcion?.split('\n').length > 3 && <em>...ver más</em>}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Modal */}
            {modalAbierto && paqueteSeleccionado && (
              <div className="modal-backdrop" onClick={cerrarModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h3>{paqueteSeleccionado.nombre}</h3>
                  <p className="precio">
                    ${typeof paqueteSeleccionado.precio === 'number'
                      ? paqueteSeleccionado.precio.toFixed(2)
                      : parseFloat(paqueteSeleccionado.precio).toFixed(2)}
                  </p>
                  <p>
                    {paqueteSeleccionado.descripcion.split('\n').map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </p>
                  <button onClick={cerrarModal}>Cerrar</button>
                </div>
              </div>
            )}

            {/* Experto */}
            {perfilNegocio && (
              <>
                <div className="experto-info">
                  <div className="foto-experto-wrapper">
                    <Link to={`/perfil/${userId}`} className="experto-link">
                      <img
                        src={perfilNegocio.fotoURL}
                        alt={perfilNegocio.nombre || 'Perfil'}
                        className="foto-experto"
                      />
                      <h4 className="nombre-experto">{perfilNegocio.nombre || 'Perfil'}</h4>
                    </Link>
                  </div>
                  <div className="descripcion-experto-wrapper">
                    <h3>Sobre el experto</h3>
                    <p className="descripcion-experto">{perfilNegocio.descripcion}</p>
                  </div>
                </div>

                <hr className="separador" />

                {perfilNegocio.telefono && (
                  <a
                    href={`https://wa.me/${perfilNegocio.telefono.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                  >
                    Mensajea a {perfilNegocio.nombre || 'el experto'}
                  </a>
                )}
              </>
            )}

            {servicio.modalidad && (
              <>
                <h3>Modalidad</h3>
                <p>{servicio.modalidad}</p>
              </>
            )}

            {servicio.instruccionesReserva && (
              <>
                <h3>Instrucciones para reservar</h3>
                <p>{servicio.instruccionesReserva}</p>
              </>
            )}

            {/* Mapa */}
            {isLoaded && hasUbicacion && (
              <>
                <h3>Ubicación del servicio</h3>
                <GoogleMap
                  mapContainerStyle={mapContainerStyle}
                  center={center}
                  zoom={15}
                  options={{ styles: isDarkMode ? darkMapStyle : undefined }}
                >
                  <Marker
                    position={center}
                    icon={{
                      url: 'https://maps.google.com/mapfiles/ms/icons/orange-dot.png',
                      scaledSize: new window.google.maps.Size(40, 40),
                    }}
                    onClick={() =>
                      window.open(
                        `https://www.google.com/maps/dir/?api=1&destination=${ubicacion.lat},${ubicacion.lng}`,
                        '_blank'
                      )
                    }
                    title="Ver en Google Maps"
                  />
                </GoogleMap>

                <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${ubicacion.lat},${ubicacion.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-maps"
                  >
                    <img
                      src="https://c0.klipartz.com/pngpicture/906/84/gratis-png-logotipo-de-la-aplicacion-google-map-diseno-web-adaptable-medios-sociales-iconos-de-computadora-de-google-maps-icono-de-mapa.png"
                      alt="Google Maps"
                      className="maps-icon"
                    />
                    Cómo llegar con Google Maps
                  </a>
                </div>
              </>
            )}

            {/* Portafolio */}
            {Array.isArray(servicio.portafolio) && servicio.portafolio.length > 0 && (
              <>
                <h3>Portafolio</h3>
                <div className="portafolio-grid">
                  {servicio.portafolio.map((item, index) =>
                    item.tipo === 'pdf' ? (
                      <iframe key={index} src={item.url} className="portafolio-pdf" title={`PDF ${index}`}></iframe>
                    ) : (
                      <img key={index} src={item.url} alt={`Portafolio ${index}`} className="portafolio-img" />
                    )
                  )}
                </div>
              </>
            )}

            {/* FAQ */}
            {servicio.faq?.length > 0 && (
              <>
                <h3>Preguntas Frecuentes (FAQ)</h3>
                <ul className="faq-lista">
                  {servicio.faq.map((item, i) => (
                    <li key={i}>
                      <strong>{item.pregunta}</strong>
                      <p>{item.respuesta}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {/* Testimonios */}
            {servicio.testimonios?.length > 0 && (
              <>
                <h3>Testimonios</h3>
                <div className="testimonios-lista">
                  {servicio.testimonios.map((t, i) => (
                    <div key={i} className="testimonio-card">
                      <p>"{t.comentario}"</p>
                      <p><strong>- {t.nombreCliente}</strong></p>
                      {t.calificacion && <p>Calificación: {t.calificacion} ⭐</p>}
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default VistaPreviaServicio;
