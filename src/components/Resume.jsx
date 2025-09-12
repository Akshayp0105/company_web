import React, { useState } from 'react';

function Resume() {
  const [resume, setResume] = useState(null);
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResume(file);
      setFileName(file.name);
    }
  };

  const handleUpload = () => {
    if (resume) {
      // Here you would typically upload to a server
      alert(`Resume "${fileName}" uploaded successfully!`);
    }
  };

  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h2>Resume Upload</h2>
      </div>
      
      <div className="resume-upload">
        <div className="form-group">
          <label>Upload your resume (PDF, DOC, DOCX)</label>
          <div className="file-input-wrapper">
            <input
              type="file"
              id="resume-upload"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="file-input"
            />
            <label htmlFor="resume-upload" className="file-label">
              Choose File
            </label>
            <span className="file-name">
              {fileName || 'No file chosen'}
            </span>
          </div>
        </div>
        
        {resume && (
          <button className="save-button" onClick={handleUpload}>
            Upload Resume
          </button>
        )}
      </div>
    </div>
  );
}

export default Resume;