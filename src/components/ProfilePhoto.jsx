import React, { useState } from 'react';

function ProfilePhoto({ user }) {
  const [photo, setPhoto] = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhoto(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h2>Profile Photo</h2>
      </div>
      
      <div className="profile-photo-container">
        <div className="photo-wrapper">
          <img 
            src={photo || '/default-profile.png'} 
            alt="Profile" 
            className="profile-photo"
          />
          <label htmlFor="photo-upload" className="edit-photo-button">
            <span>✏️</span>
          </label>
          <input
            id="photo-upload"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            style={{ display: 'none' }}
          />
        </div>
        
        <h3 className="user-name">{user.name}</h3>
        <p className="user-role">{user.responsibilities}</p>
      </div>
    </div>
  );
}

export default ProfilePhoto;