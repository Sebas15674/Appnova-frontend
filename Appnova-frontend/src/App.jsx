// src/App.jsx
import { useState } from 'react';
import Home from './pages/Home/Home.jsx';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import './styles/index.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="app">
      {/* Botón Hamburguesa - Solo visible en móvil */}
      <button 
        className={`hamburger-btn ${isSidebarOpen ? 'hamburger-btn--open' : ''}`}
        onClick={toggleSidebar}
        aria-label="Toggle menu"
        aria-expanded={isSidebarOpen}
      >
        <span className="hamburger-btn__line"></span>
        <span className="hamburger-btn__line"></span>
        <span className="hamburger-btn__line"></span>
      </button>

      {/* Overlay para cerrar sidebar al hacer clic fuera */}
      {isSidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      
      <main className="app-main">
        <Home />
      </main>
    </div>
  );
}

export default App;