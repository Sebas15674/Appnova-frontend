// src/hooks/useProjects.js
import { useState, useEffect } from 'react';
import { mockProjects, mockSemilleros, mockAprendicesOptions, mockEstados } from '../Data/MockData';

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [filters, setFilters] = useState({
    nombre: '',
    semillero: 'Todos',
    aprendices: 'Todos',
    estado: 'Todos'
  });

  // Cargar proyectos iniciales
  useEffect(() => {
    setProjects(mockProjects);
    setFilteredProjects(mockProjects);
  }, []);

  // Aplicar filtros
  useEffect(() => {
    let result = projects;

    // Filtrar por nombre
    if (filters.nombre) {
      result = result.filter(project =>
        project.name.toLowerCase().includes(filters.nombre.toLowerCase())
      );
    }

    // Filtrar por semillero
    if (filters.semillero !== 'Todos') {
      result = result.filter(project =>
        project.semillero === filters.semillero
      );
    }

    // Filtrar por aprendices
    if (filters.aprendices !== 'Todos') {
      const aprendicesRange = filters.aprendices;
      result = result.filter(project => {
        if (aprendicesRange === '1-2 aprendices') return project.aprendices <= 2;
        if (aprendicesRange === '3-4 aprendices') return project.aprendices >= 3 && project.aprendices <= 4;
        if (aprendicesRange === '5+ aprendices') return project.aprendices >= 5;
        return true;
      });
    }

    // Filtrar por estado
    if (filters.estado !== 'Todos') {
      const estadoMap = {
        'En curso': 'en-curso',
        'Completado': 'completado',
        'Pendiente': 'pendiente'
      };
      result = result.filter(project =>
        project.estado === estadoMap[filters.estado]
      );
    }

    setFilteredProjects(result);
  }, [projects, filters]);

  // Actualizar filtros
  const updateFilter = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  // Crear proyecto
  const createProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      ...projectData,
      fechaInicio: new Date().toISOString().split('T')[0],
      progreso: 0,
      estado: 'en-curso'
    };
    
    setProjects(prev => [...prev, newProject]);
    return newProject;
  };

  // Editar proyecto
  const updateProject = (id, updatedData) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === id ? { ...project, ...updatedData } : project
      )
    );
  };

  // Eliminar proyecto
  const deleteProject = (id) => {
    setProjects(prev => prev.filter(project => project.id !== id));
  };

  // Obtener opciones para filtros
  const getFilterOptions = () => ({
    semilleros: ['Todos', ...mockSemilleros],
    aprendices: ['Todos', ...mockAprendicesOptions],
    estados: mockEstados
  });

  return {
    projects: filteredProjects,
    allProjects: projects,
    filters,
    updateFilter,
    createProject,
    updateProject,
    deleteProject,
    getFilterOptions
  };
};