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
        <h1>QuickDesk</h1>
        <nav>
          {user ? (
            <>
              <Link to="/">Dashboard</Link>
              <Link to="/tickets">My Tickets</Link>
              {user.role === 'agent' && <Link to="/tickets">All Tickets</Link>}
              {user.role === 'admin' && (
                <>
                  <Link to="/manage-users">Manage Users</Link>
                  <Link to="/manage-categories">Manage Categories</Link>
                </>
              )}
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
