import axios from "axios";

export const axiosConfig = axios.create({
    baseURL: 'https://api-peliculas-nub2.onrender.com'
})

