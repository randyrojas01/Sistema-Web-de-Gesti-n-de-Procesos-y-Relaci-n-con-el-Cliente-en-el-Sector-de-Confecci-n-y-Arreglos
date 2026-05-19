import React, { useState } from 'react';
import './App.css';

// Usar 'export default' es vital para que index.js lo encuentre
export default function App() {
  const [citas, setCitas] = useState([
    { id: 1, description: 'Cita con Juan Pérez para traje a medida - 15/03/2024 10:00' },
    { id: 2, description: 'Cita con María García para arreglo de vestido - 16/03/2024 14:30' }
  ]);
  const [nuevaCita, setNuevaCita] = useState('');

  const agregarCita = (e) => {
    e.preventDefault();
    if (!nuevaCita.trim()) return;
    
    const nueva = {
      id: Date.now(),
      description: nuevaCita
    };
    
    setCitas(prevCitas => [...prevCitas, nueva]);
    setNuevaCita('');
  };

  const eliminarCita = (id) => {
    setCitas(citas.filter(cita => cita.id !== id));
  };

  return (
    <div className="App">
      <header className="App-header-custom">
        <h1>Sastrería Gestión</h1>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#citas">Citas</a>
        </nav>
      </header>

      <main className="container">
        <section id="inicio" className="hero">
          <h2>Elegancia a su medida</h2>
          <p>Tradición y detalle en cada puntada. Creamos prendas únicas que cuentan su historia.</p>
        </section>

        <section id="servicios" className="services">
          <h3>Nuestros Servicios</h3>
          <div className="services-grid">
            <div className="service-card"><h4>Trajes a Medida</h4><p>Diseño exclusivo desde cero.</p></div>
            <div className="service-card"><h4>Arreglos</h4><p>Ajustamos sus prendas favoritas.</p></div>
            <div className="service-card"><h4>Novias</h4><p>Especialistas en vestidos de gala.</p></div>
          </div>
        </section>

        <section id="citas" className="appointments-section">
          <h3>Gestión de Citas</h3>
          
          <form onSubmit={agregarCita} className="appointment-form" aria-label="Formulario de citas">
            <label htmlFor="cita-input" className="sr-only">Descripción de la cita</label>
            <input 
              id="cita-input"
              type="text" 
              placeholder="Ej: Juan Pérez - Traje nuevo - 20/04 11:00" 
              value={nuevaCita}
              onChange={(e) => setNuevaCita(e.target.value)}
              required
            />
            <button type="submit">Agendar Cita</button>
          </form>

          <div className="citas-list">
            {citas.length === 0 ? (
              <p className="no-data">No hay citas pendientes.</p>
            ) : (
              <ul>
                {citas.map(cita => (
                  <li key={cita.id} className="cita-item">
                    <span>{cita.description}</span>
                    <button onClick={() => eliminarCita(cita.id)} className="btn-delete">Eliminar</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <footer className="footer">
        <p>&copy; 2024 Sastrería Gestión - Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}