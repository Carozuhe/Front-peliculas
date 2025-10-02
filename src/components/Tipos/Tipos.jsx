import { useEffect, useState } from "react";
import { obtenerTipos } from "../../services/TipoService";

export default function Tipos() {
  const [tipos, setTipos] = useState([]);

  const listaTipos = async () => {
    try {
      const { data } = await obtenerTipos();
      setTipos(data);
    } catch (error) {
      console.log("Error al obtener tipos:", error);
    }
  };

  useEffect(() => {
    listaTipos();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🗂️ Gestión de Tipos</h2>
      <table className="table table-striped table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Fecha Creación</th>
            <th>Fecha Actualización</th>
          </tr>
        </thead>
        <tbody>
          {tipos.length > 0 ? (
            tipos.map((t) => (
              <tr key={t._id}>
                <td>{t.nombre}</td>
                <td>{t.descripcion}</td>
                <td>{t.fechaCreacion ? new Date(t.fechaCreacion).toLocaleDateString() : "-"}</td>
                <td>{t.fechaActualizacion ? new Date(t.fechaActualizacion).toLocaleDateString() : "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">No hay tipos registrados.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
