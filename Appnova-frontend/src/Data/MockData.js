// src/data/mockData.js
export const mockProjects = [
  {
    id: 1,
    name: "Proyecto de Bilingüismo",
    semillero: "Biometrónica",
    aprendices: 3,
    fechaInicio: "2024-01-15",
    progreso: 30,
    estado: "en-curso",
    lider: "María Rodríguez",
    descripcion: "Proyecto para mejorar las competencias en inglés"
  },
  {
    id: 2,
    name: "Sistema IoT para Agricultura",
    semillero: "TecnoLab4.0", 
    aprendices: 5,
    fechaInicio: "2024-02-01",
    progreso: 75,
    estado: "en-curso",
    lider: "Carlos Sánchez",
    descripcion: "Desarrollo de sistema de monitoreo para cultivos"
  },
  {
    id: 3,
    name: "App de Gestión Educativa",
    semillero: "Biometrónica",
    aprendices: 4,
    fechaInicio: "2024-01-10",
    progreso: 100,
    estado: "completado",
    lider: "Ana Gómez",
    descripcion: "Aplicación para gestión de procesos educativos"
  },
  {
    id: 4,
    name: "Robot Asistente Médico",
    semillero: "Biometrónica",
    aprendices: 2,
    fechaInicio: "2024-03-01", 
    progreso: 15,
    estado: "pendiente",
    lider: "Luis Fernández",
    descripcion: "Desarrollo de robot para asistencia en hospitales"
  },
  {
    id: 5,
    name: "Plataforma E-learning",
    semillero: "TecnoLab4.0",
    aprendices: 6,
    fechaInicio: "2024-01-20",
    progreso: 90,
    estado: "en-curso",
    lider: "Laura Martínez",
    descripcion: "Plataforma de educación en línea con IA"
  }
];

export const mockSemilleros = [
  "Biometrónica",
  "TecnoLab4.0"
];

export const mockAprendicesOptions = [
  "1-2 aprendices",
  "3-4 aprendices", 
  "5+ aprendices"
];

export const mockEstados = [
  "Todos",
  "En curso",
  "Completado",
  "Pendiente"
];