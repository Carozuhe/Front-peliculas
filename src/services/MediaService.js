import { axiosConfig } from "../configuration/axiosConfig";

const obtenerMedias = () => {
  return axiosConfig.get("medias", {
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
  });
};

const crearMedia = (data = {}) => {
  return axiosConfig.post("medias", data, {
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
  });
};

const obtenerMediaPorId = (id) => {
  return axiosConfig.get(`medias/${id}`);
};

const editarMedia = (id, data) => {
  return axiosConfig.put(`medias/${id}`, data);
};

const eliminarMedia = (id) => {
  return axiosConfig.delete(`medias/${id}`);
};

export {
  obtenerMedias,
  crearMedia,
  obtenerMediaPorId,
  editarMedia,
  eliminarMedia,
};
