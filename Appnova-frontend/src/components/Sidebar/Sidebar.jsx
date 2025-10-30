// src/components/Sidebar/Sidebar.jsx
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <div className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        {/* Botón de cerrar dentro del sidebar (solo móvil) */}
        <button 
          className="sidebar__close-btn"
          onClick={onClose}
          aria-label="Cerrar menú"
        >
          <span className="sidebar__close-icon">×</span>
        </button>
        
        <div className="sidebar__header">
          <h1 className="sidebar__title">SENNOVA</h1>
        </div>
        
        <nav className="sidebar__nav" aria-label="Navegación principal">
          <ul className="sidebar__list">
            <li className="sidebar__item">
              <span className="sidebar__icon" aria-hidden="true">🏠</span>
              <span className="sidebar__text">Inicio</span>
            </li>
            
            <li className="sidebar__item">
              <span className="sidebar__icon" aria-hidden="true">📁</span>
              <span className="sidebar__text">Proyectos</span>
            </li>
          
            <li className="sidebar__item">
              <span className="sidebar__icon" aria-hidden="true">👥</span>
              <span className="sidebar__text">Aprendices</span>
            </li>

            <li className="sidebar__item">
              <span className="sidebar__icon" aria-hidden="true">👨‍🏫</span>
              <span className="sidebar__text">Instructores</span>
            </li>

            <li className="sidebar__item">
              <span className="sidebar__icon" aria-hidden="true">📊</span>
              <span className="sidebar__text">Reportes</span>
            </li>
          </ul>
        </nav>
        
        <div className="sidebar__footer">
          <div className="sidebar__item sidebar__item--logout">
            <span className="sidebar__icon" aria-hidden="true">🚪</span>
            <span className="sidebar__text">Cerrar sesión</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;