
import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import PageHome from "./pages/PageHome";
import Cadastro from "./pages/Cadastro";
import Login from "./pages/Login";
import Pix from "./pages/Pix";
import MinhasContas from "./pages/MinhasContas";
import Criarcontas from "./pages/Criarcontas";
import Contas from "./pages/Contas";
import Criarcartao from "./pages/Criarcartao";

function App() {
  return (
    <Routes>
      {/* Página inicial pública */}
      <Route path="/" element={<Home />} />

      {/* Cadastro */}
      <Route path="/Cadastro" element={<Cadastro />} />

      {/* Login */}
      <Route path="/Login" element={<Login />} />

      {/* Página após o login */}
      <Route path="/PageHome" element={<PageHome />} />

      <Route path="/Pix" element={<Pix />} />

      <Route path="/MinhasContas" element={<MinhasContas />} />

      <Route path="/Criarcontas" element={<Criarcontas />} />

      <Route path="/Contas" element={<Contas />} />

      <Route path="/Criarcartao" element={<Criarcartao />} />
    </Routes>
  );
}

export default App;
