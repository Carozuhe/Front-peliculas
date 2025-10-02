import { useEffect, useState } from "react";
import { obtenerDirectores } from "../../services/DirectorService";

export default function Directores() {
  const [directores, setDirectores] = useState([]);

  const listaDirectores = async () => {
    try {
      const { data } = await obtenerDirectores();
      setDirectores(data);
    } catch (error) {
      console.log("Error al obtener directores:", error);
    }
  };

  useEffect(() => {
    listaDirectores();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">👤 Gestión de Directores</h2>
      <table className="table table-striped table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Nombres</th>
            <th>Estado</th>
            <th>Fecha Creación</th>
            <th>Fecha Actualización</th>
          </tr>
        </thead>
        <tbody>
          {directores.length > 0 ? (
            directores.map((dir) => (
              <tr key={dir._id}>
                <td>{dir.nombres}</td>
                <td>{dir.estado ? "Activo ✅" : "Inactivo ❌"}</td>
                <td>{dir.fechaCreacion ? new Date(dir.fechaCreacion).toLocaleDateString() : "-"}</td>
                <td>{dir.fechaActualizacion ? new Date(dir.fechaActualizacion).toLocaleDateString() : "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">No hay directores registrados.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
