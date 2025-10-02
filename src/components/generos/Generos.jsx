import { useEffect, useState } from "react";
import { obtenerGeneros } from "../../services/GeneroService";

export default function Generos() {
  const [generos, setGeneros] = useState([]);

  const listaGeneros = async () => {
    try {
      const { data } = await obtenerGeneros();
      setGeneros(data);
    } catch (error) {
      console.log("Error al obtener géneros:", error);
    }
  };

  useEffect(() => {
    listaGeneros();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">📂 Gestión de Géneros</h2>
      <table className="table table-striped table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Fecha Creación</th>
            <th>Fecha Actualización</th>
          </tr>
        </thead>
        <tbody>
          {generos.length > 0 ? (
            generos.map((genero) => (
              <tr key={genero._id}>
                <td>{genero.nombre}</td>
                <td>{genero.descripcion}</td>
                <td>{genero.estado ? "Activo ✅" : "Inactivo ❌"}</td>
                <td>
                  {genero.fechaCreacion
                    ? new Date(genero.fechaCreacion).toLocaleDateString()
                    : "-"}
                </td>
                <td>
                  {genero.fechaActualizacion
                    ? new Date(genero.fechaActualizacion).toLocaleDateString()
                    : "-"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No hay géneros registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
