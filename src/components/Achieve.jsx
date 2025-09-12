import React, { useState } from 'react';

function Achieve() {
  const [achievements, setAchievements] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a backend
  };

  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h2>Achievements & Details</h2>
        <button 
          className="edit-button"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? 'Cancel' : 'Edit'}
        </button>
      </div>
      
      <div className="achievements">
        {isEditing ? (
          <>
            <div className="form-group">
              <label>Your Qualifications and Achievements</label>
              <textarea
                value={achievements}
                onChange={(e) => setAchievements(e.target.value)}
                className="form-control"
                rows="6"
                placeholder="List your qualifications, certifications, awards, and other achievements..."
              />
            </div>
            <button className="save-button" onClick={handleSave}>
              Save
            </button>
          </>
        ) : (
          <div className="achievements-content">
            {achievements ? (
              <p>{achievements}</p>
            ) : (
              <p className="no-achievements">
                No achievements added yet. Click Edit to add your qualifications and achievements.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Achieve;