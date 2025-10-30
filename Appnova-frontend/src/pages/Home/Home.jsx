// pages/Home/Home.jsx
import { useState } from 'react';
import './Home.css';
import ProjectTable from '../../components/ProjectTable/ProjectTable.jsx';
import Button from '../../components/Button/Button.jsx';
import { useProjects } from '../../hook/useProjects';

const Home = () => {
  const {
    projects,
    filters,
    updateFilter,
    createProject,
    updateProject,
    deleteProject,
    getFilterOptions
  } = useProjects();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const filterOptions = getFilterOptions();

  const handleCreateProject = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleDeleteProject = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este proyecto?')) {
      deleteProject(id);
    }
  };

  const handleSaveProject = (projectData) => {
    if (editingProject) {
      updateProject(editingProject.id, projectData);
    } else {
      createProject(projectData);
    }
    setIsModalOpen(false);
  };

  const handleFilterChange = (filterName, value) => {
    updateFilter(filterName, value);
  };

  const clearFilters = () => {
    updateFilter('nombre', '');
    updateFilter('semillero', 'Todos');
    updateFilter('aprendices', 'Todos');
    updateFilter('estado', 'Todos');
  };

  return (
    <div className="home">
      <div className="home__header">
        <div className="home__title-section">
          <h1 className="home__title">HOME</h1>
          <h2 className="home__subtitle">Mis proyectos</h2>
        </div>
        
        <div className="home__actions">
          <Button 
            variant="primary" 
            size="medium" 
            icon="+"
            onClick={handleCreateProject}
          >
            Crear proyecto
          </Button>
        </div>
      </div>
      
      {/* Filtros funcionales */}
      <div className="home__filters">
        <div className="filter-group">
          <label className="filter-group__label">Nombre del proyecto</label>
          <input
            type="text"
            className="filter-group__input"
            placeholder="Buscar proyecto..."
            value={filters.nombre}
            onChange={(e) => handleFilterChange('nombre', e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <label className="filter-group__label">Semillero</label>
          <select
            className="filter-group__select"
            value={filters.semillero}
            onChange={(e) => handleFilterChange('semillero', e.target.value)}
          >
            {filterOptions.semilleros.map(semillero => (
              <option key={semillero} value={semillero}>
                {semillero}
              </option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label className="filter-group__label">Aprendices</label>
          <select
            className="filter-group__select"
            value={filters.aprendices}
            onChange={(e) => handleFilterChange('aprendices', e.target.value)}
          >
            {filterOptions.aprendices.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-group__label">Estado</label>
          <select
            className="filter-group__select"
            value={filters.estado}
            onChange={(e) => handleFilterChange('estado', e.target.value)}
          >
            {filterOptions.estados.map(estado => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-group__label">&nbsp;</label>
          <Button
            variant="secondary"
            size="medium"
            onClick={clearFilters}
          >
            Limpiar filtros
          </Button>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="home__results">
        <p className="results__count">
          Mostrando {projects.length} proyecto{projects.length !== 1 ? 's' : ''}
        </p>
      </div>
      
      <div className="home__content">
        <ProjectTable 
          projects={projects}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
        />
      </div>

      {/* Modal que crearemos después */}
      {/* {isModalOpen && (
        <StepModal
          project={editingProject}
          onSave={handleSaveProject}
          onClose={() => setIsModalOpen(false)}
        />
      )} */}
    </div>
  );
};

export default Home;