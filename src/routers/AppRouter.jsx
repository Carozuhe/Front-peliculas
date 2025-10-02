import { BrowserRouter, Routes, Route } from "react-router-dom";
import Generos from "../components/generos/Generos";
import Directores from "../components/directores/Directores";
import Productoras from "../components/productoras/Productoras";
import Tipos from "../components/tipos/Tipo";
import Medias from "../components/medias/Media";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/generos" element={<Generos />} />
        <Route path="/directores" element={<Directores />} />
        <Route path="/productoras" element={<Productoras />} />
        <Route path="/tipos" element={<Tipos />} />
        <Route path="/medias" element={<Medias />} />
      </Routes>
    </BrowserRouter>
  );
}
