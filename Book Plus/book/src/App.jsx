import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Paginainicial from './pages/Paginainicial.jsx';
import Login from './pages/Login.jsx';
import Cadastrar from './pages/Cadastrar.jsx';
import CatalogodeLivros from './pages/CatalogodeLivros.jsx';
import DetalhesdoLivro from './pages/DetalhesdoLivro.jsx';
import './style/style.css';
import PrivateRoute from "./components/PrivateRoute";
import Admin from "./pages/Admin";


function App() {
  return (
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Paginainicial />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Cadastrar />} />
            <Route path="/catalogo" element={<CatalogodeLivros />} />
            <Route path="/livro/:id" element={<DetalhesdoLivro />} />
              <Route
                  path="/admin"
                  element={
                      <PrivateRoute>
                          <Admin />
                      </PrivateRoute>
                  }
              />
          </Routes>
        </div>
      </Router>
  );
}

export default App;