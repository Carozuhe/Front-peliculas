import { axiosConfig } from "../configuration/axiosConfig";

const obtenerProductoras = () => {
  return axiosConfig.get("productoras", {
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
  });
};

const crearProductora = (data = {}) => {
  return axiosConfig.post("productoras", data, {
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
  });
};

const obtenerProductoraPorId = (id) => {
  return axiosConfig.get(`productoras/${id}`);
};

const editarProductora = (id, data) => {
  return axiosConfig.put(`productoras/${id}`, data);
};

const eliminarProductora = (id) => {
  return axiosConfig.delete(`productoras/${id}`);
};

export {
  obtenerProductoras,
  crearProductora,
  obtenerProductoraPorId,
  editarProductora,
  eliminarProductora,
};
