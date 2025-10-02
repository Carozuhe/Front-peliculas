import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home/Home";
import Generos from "./components/generos/Generos";
import Directores from "./components/directores/Directores";
import Productoras from "./components/productoras/Productoras";
import Tipos from "./components/tipos/Tipos";
import Medias from "./components/medias/Medias";
import Navigation from "./components/navigation/Navigation";

function App() {
  return (
    <Router>
      <Navigation />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/generos" element={<Generos />} />
          <Route path="/directores" element={<Directores />} />
          <Route path="/productoras" element={<Productoras />} />
          <Route path="/tipos" element={<Tipos />} />
          <Route path="/medias" element={<Medias />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
