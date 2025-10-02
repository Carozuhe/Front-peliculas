import { useEffect, useState } from "react";
import { obtenerMedias } from "../../services/MediaService";

export default function Medias() {
  const [medias, setMedias] = useState([]);

  const listaMedias = async () => {
    try {
      const { data } = await obtenerMedias();
      setMedias(data);
    } catch (error) {
      console.log("Error al obtener medias:", error);
    }
  };

  useEffect(() => {
    listaMedias();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🎞️ Gestión de Películas y Series</h2>
      <table className="table table-striped table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Serial</th>
            <th>Título</th>
            <th>Sinopsis</th>
            <th>URL</th>
            <th>Año Estreno</th>
            <th>Género</th>
            <th>Director</th>
            <th>Productora</th>
            <th>Tipo</th>
            <th>Fecha Creación</th>
            <th>Fecha Actualización</th>
          </tr>
        </thead>
        <tbody>
          {medias.length > 0 ? (
            medias.map((m) => (
              <tr key={m._id}>
                <td>{m.serial}</td>
                <td>{m.titulo}</td>
                <td>{m.sinopsis}</td>
                <td>{m.url ? <a href={m.url} target="_blank" rel="noreferrer">Ver</a> : "-"}</td>
                <td>{m.añoEstreno ?? m.anioEstreno ?? "-"}</td>
                <td>{m.genero?.nombre ?? "-"}</td>
                <td>{m.director?.nombres ?? "-"}</td>
                <td>{m.productora?.nombre ?? "-"}</td>
                <td>{m.tipo?.nombre ?? "-"}</td>
                <td>{m.fechaCreacion ? new Date(m.fechaCreacion).toLocaleDateString() : "-"}</td>
                <td>{m.fechaActualizacion ? new Date(m.fechaActualizacion).toLocaleDateString() : "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="11" className="text-center">No hay películas ni series registradas.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
