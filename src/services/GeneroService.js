import { axiosConfig } from "../configuration/axiosConfig";

// Obtener todos los géneros
const obtenerGeneros = () => {
  return axiosConfig.get("generos", {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
};

// Crear un nuevo género
const crearGenero = (data = {}) => {
  return axiosConfig.post("generos", data, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
};

// Obtener un género por ID
const obtenerGeneroPorId = (id) => {
  return axiosConfig.get(`generos/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
};

// Editar un género
const editarGenero = (id, data = {}) => {
  return axiosConfig.put(`generos/${id}`, data, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
};

// Eliminar un género
const eliminarGenero = (id) => {
  return axiosConfig.delete(`generos/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
};

export {
  obtenerGeneros,
  crearGenero,
  obtenerGeneroPorId,
  editarGenero,
  eliminarGenero,
};
