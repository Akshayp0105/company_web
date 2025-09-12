import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css';
import ProfilePhoto from '../components/ProfilePhoto';
import UserDetails from '../components/UserDetails';
import ProjectUpload from '../components/ProjectUpload';
import Achieve from '../components/Achieve';
import Resume from '../components/Resume';

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get user data from location state or use defaults
  const [user, setUser] = useState({
    name: location.state?.name || 'John Doe',
    email: location.state?.email || 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    nationality: 'United States',
    responsibilities: 'Full Stack Developer'
  });

  useEffect(() => {
    // If we received user data from login/signup, update the state
    if (location.state) {
      setUser(prevUser => ({
        ...prevUser,
        name: location.state.name || prevUser.name,
        email: location.state.email || prevUser.email
      }));
    }
  }, [location.state]);

  const handleBack = () => {
    navigate('/login');
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <button className="back-button" onClick={handleBack}>
            &larr; Back to Login
          </button>
          <h1>Dashboard</h1>
        </div>

        <div className="dashboard-content">
          <div className="left-column">
            <ProfilePhoto user={user} />
            <Resume />
          </div>

          <div className="right-column">
            <UserDetails user={user} setUser={setUser} />
            <ProjectUpload />
            <Achieve />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;