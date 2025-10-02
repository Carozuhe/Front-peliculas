import { useEffect, useState } from "react";
import { obtenerProductoras } from "../../services/ProductoraService";

export default function Productoras() {
  const [productoras, setProductoras] = useState([]);

  const listaProductoras = async () => {
    try {
      const { data } = await obtenerProductoras();
      setProductoras(data);
    } catch (error) {
      console.log("Error al obtener productoras:", error);
    }
  };

  useEffect(() => {
    listaProductoras();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🏢 Gestión de Productoras</h2>
      <table className="table table-striped table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Slogan</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Fecha Creación</th>
            <th>Fecha Actualización</th>
          </tr>
        </thead>
        <tbody>
          {productoras.length > 0 ? (
            productoras.map((p) => (
              <tr key={p._id}>
                <td>{p.nombre}</td>
                <td>{p.slogan}</td>
                <td>{p.descripcion}</td>
                <td>{p.estado ? "Activo ✅" : "Inactivo ❌"}</td>
                <td>{p.fechaCreacion ? new Date(p.fechaCreacion).toLocaleDateString() : "-"}</td>
                <td>{p.fechaActualizacion ? new Date(p.fechaActualizacion).toLocaleDateString() : "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">No hay productoras registradas.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
