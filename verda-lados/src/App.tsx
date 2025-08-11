import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

// Importaciones de tus componentes
import Helado from './components/Helado';
import Footer from './components/footer';
import Header from './components/Header';
import Contacto from './components/Contacto';
import type { Sabor } from './types';
import './App.css';

// Datos de los sabores
const saboresData = {
  chocolate: {
    nombre: "Chocolate",
    descripcion: "El clásico sabor a chocolate, rico y cremoso. Hecho con el mejor cacao.",
  },
  vainilla: {
    nombre: "Vainilla",
    descripcion: "Una vainilla suave y aromática, perfecta para cualquier ocasión.",
  }
};

// Componente para la página principal
function HomePage() {
  const [saborActual, setSaborActual] = useState<Sabor>('vainilla');
  const infoSaborActual = saboresData[saborActual];

  const handleSaborChange = (sabor: Sabor) => {
    setSaborActual(sabor);
  };

  return (
    <>
      <Helado sabor={saborActual} />
      <div className="overlay">
        {/* Título y subtítulo */}
        <div className="main-info">
          <h1>Verdalados</h1>
          <p>Helados que desafían la gravedad</p>
        </div>
        {/* Sección de descripción */}
        <div className="sabor-info">
          <h2>{infoSaborActual.nombre}</h2>
          <p>{infoSaborActual.descripcion}</p>
        </div>
        {/* Botones */}
        <div className="sabor-menu-bottom">
          <button onClick={() => handleSaborChange('chocolate')}>Chocolate</button>
          <button onClick={() => handleSaborChange('vainilla')}>Vainilla</button>
        </div>
      </div>
    </>
  );
}

// Componente App que maneja las rutas
function App() {
  return (
    <BrowserRouter>
      <div className="main-container">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contacto" element={<Contacto />} />
          {/* Aquí puedes agregar más rutas */}
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;