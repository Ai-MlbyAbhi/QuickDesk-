import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <h1 className="logo">
            <Link to="/">QuickDesk</Link>
          </h1>
          
          {user ? (
            <div className="header-nav">
              <span className="user-info">
                Welcome, {user.name} ({user.role})
              </span>
              
              <nav>
                <Link to="/dashboard">Dashboard</Link>
                
                {user.role === 'end_user' && (
                  <>
                    <Link to="/tickets">My Tickets</Link>
                    <Link to="/create-ticket">Create Ticket</Link>
                  </>
                )}
                
                {(user.role === 'agent' || user.role === 'admin') && (
                  <>
                    <Link to="/tickets">All Tickets</Link>
                  </>
                )}
                
                {user.role === 'admin' && (
                  <>
                    <Link to="/manage-users">Manage Users</Link>
                    <Link to="/manage-categories">Manage Categories</Link>
                  </>
                )}
                
                <button onClick={handleLogout} className="btn btn-outline">
                  Logout
                </button>
              </nav>
            </div>
          ) : (
            <nav>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
