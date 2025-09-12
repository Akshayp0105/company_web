import React, { useState } from 'react';

function ProjectUpload() {
  const [projects, setProjects] = useState([]);
  const [githubUrl, setGithubUrl] = useState('');

  const handleAddProject = () => {
    if (githubUrl.trim()) {
      setProjects([...projects, { id: Date.now(), url: githubUrl }]);
      setGithubUrl('');
    }
  };

  const handleRemoveProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h2>Project Upload</h2>
      </div>
      
      <div className="project-upload">
        <div className="form-group">
          <label>GitHub Project URL</label>
          <div className="input-group">
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="form-control"
              placeholder="https://github.com/username/repository"
            />
            <button 
              className="save-button"
              onClick={handleAddProject}
              style={{ marginLeft: '0.5rem', padding: '0.8rem 1rem' }}
            >
              Add
            </button>
          </div>
        </div>
        
        <div className="projects-list">
          <h3>Your Projects</h3>
          {projects.length === 0 ? (
            <p className="no-projects">No projects added yet</p>
          ) : (
            <ul>
              {projects.map(project => (
                <li key={project.id} className="project-item">
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    {project.url}
                  </a>
                  <button 
                    className="remove-button"
                    onClick={() => handleRemoveProject(project.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectUpload;