import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';

const ManageUsers = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // In a real implementation, you would have an endpoint to fetch all users
        // For now, we'll just show the current user as an example
        const res = await authService.getMe();
        setUsers([res.data]);
      } catch (err) {
        setError('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };

    if (user && user.role === 'admin') {
      fetchUsers();
    }
  }, [user]);

  // In a real implementation, you would have functions to:
  // - Change user roles
  // - Delete users
  // - Reset passwords

  if (user && user.role !== 'admin') {
    return <div className="alert alert-danger">Access denied. Admins only.</div>;
  }

  if (loading) {
    return <div>Loading users...</div>;
  }

  return (
    <div className="manage-users">
      <h2>Manage Users</h2>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="users-list">
        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          users.map(u => (
            <div key={u._id} className="user-item">
              <div className="user-info">
                <h3>{u.name}</h3>
                <p>Email: {u.email}</p>
                <p>Role: {u.role}</p>
              </div>
              <div className="user-actions">
                {/* In a real implementation, you would have action buttons here */}
                <button className="btn btn-outline" disabled>
                  Edit Role
                </button>
                <button className="btn btn-danger" disabled>
                  Delete User
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
