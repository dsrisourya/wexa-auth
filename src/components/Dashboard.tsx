import React from 'react';
import './Dashboard.css';

interface DashboardProps {
  userEmail: string;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userEmail, onLogout }) => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard</h1>
          <div className="user-info">
            <span className="user-email">{userEmail}</span>
            <button onClick={onLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>
      
      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>Welcome to your Dashboard!</h2>
          <p>You have successfully logged in.</p>
        </div>
        
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Profile</h3>
            <p>Manage your account settings and preferences.</p>
          </div>
          
          <div className="dashboard-card">
            <h3>Analytics</h3>
            <p>View your usage statistics and insights.</p>
          </div>
          
          <div className="dashboard-card">
            <h3>Settings</h3>
            <p>Configure your application preferences.</p>
          </div>
          
          <div className="dashboard-card">
            <h3>Support</h3>
            <p>Get help and contact our support team.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
