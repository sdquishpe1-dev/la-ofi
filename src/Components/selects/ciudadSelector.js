import React, { useState, useEffect } from "react";

const CiudadSelector = ({ ciudadLugar, setCiudadLugar }) => {
  const [ciudades, setCiudades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCiudadesEcuador = async () => {
      try {
        const response = await fetch("https://countriesnow.space/api/v0.1/countries/cities", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ country: "Ecuador" }),
        });

        const data = await response.json();
        setCiudades(data.data); // Guardamos las ciudades en el estado
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar ciudades:", error);
        setLoading(false);
      }
    };

    getCiudadesEcuador();
  }, []);

  return (
    <div>
      <p>Ciudad</p>
      {loading ? (
        <p>Cargando ciudades...</p>
      ) : (
        <select
          value={ciudadLugar}
          onChange={(e) => setCiudadLugar(e.target.value)}
          required
        >
          <option value="">Seleccione una ciudad</option>
          {ciudades.map((ciudad, index) => (
            <option key={index} value={ciudad}>
              {ciudad}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default CiudadSelector;
