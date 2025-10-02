import { axiosConfig } from "../configuration/axiosConfig";

const obtenerDirectores = () => {
  return axiosConfig.get("directores", {
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
  });
};

const crearDirector = (data = {}) => {
  return axiosConfig.post("directores", data, {
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
  });
};

const obtenerDirectorPorId = (id) => {
  return axiosConfig.get(`directores/${id}`);
};

const editarDirector = (id, data) => {
  return axiosConfig.put(`directores/${id}`, data);
};

const eliminarDirector = (id) => {
  return axiosConfig.delete(`directores/${id}`);
};

export {
  obtenerDirectores,
  crearDirector,
  obtenerDirectorPorId,
  editarDirector,
  eliminarDirector,
};
