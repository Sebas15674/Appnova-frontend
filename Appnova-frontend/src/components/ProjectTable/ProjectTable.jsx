// components/ProjectTable/ProjectTable.jsx
import './ProjectTable.css';

const ProjectTable = ({ projects, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  const getStatusBadge = (estado) => {
    const statusConfig = {
      'en-curso': { class: 'status--in-progress', text: 'En curso' },
      'completado': { class: 'status--completed', text: 'Completado' },
      'pendiente': { class: 'status--pending', text: 'Pendiente' }
    };
    
    const config = statusConfig[estado] || statusConfig['pendiente'];
    
    return <span className={`status ${config.class}`}>{config.text}</span>;
  };

  return (
    <table className="table">
      <thead className="table__header">
        <tr className="table__row">
          <th className="table__cell table__cell--header">Proyecto</th>
          <th className="table__cell table__cell--header">Semillero</th>
          <th className="table__cell table__cell--header">Aprendices</th>
          <th className="table__cell table__cell--header">Fecha inicio</th>
          <th className="table__cell table__cell--header">Progreso</th>
          <th className="table__cell table__cell--header">Estado</th>
          <th className="table__cell table__cell--header">Acciones</th>
        </tr>
      </thead>
      <tbody className="table__body">
        {projects.map((project) => (
          <tr key={project.id} className="table__row">
            <td className="table__cell">{project.name}</td>
            <td className="table__cell">{project.semillero}</td>
            <td className="table__cell">{project.aprendices}</td>
            <td className="table__cell">{formatDate(project.fechaInicio)}</td>
            <td className="table__cell">
              <div className="progress">
                <div className="progress__bar">
                  <div 
                    className="progress__fill" 
                    style={{ width: `${project.progreso}%` }}
                  ></div>
                </div>
                <span className="progress__text">{project.progreso}%</span>
              </div>
            </td>
            <td className="table__cell">
              {getStatusBadge(project.estado)}
            </td>
            <td className="table__cell">
              <button 
                className="action-button action-button--edit"
                onClick={() => onEdit(project)}
                aria-label="Editar proyecto"
              >
                ✏️
              </button>
              <button 
                className="action-button action-button--delete"
                onClick={() => onDelete(project.id)}
                aria-label="Eliminar proyecto"
              >
                🗑️
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProjectTable;