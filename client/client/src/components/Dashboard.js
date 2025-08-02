import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ticketService } from '../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        let params = {};
        
        if (user.role === 'end_user') {
          // End users only see their own tickets
          params.user = user._id;
        }
        
        const res = await ticketService.getTickets(params);
        setTickets(res.data);
      } catch (err) {
        setError('Failed to fetch tickets');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchTickets();
    }
  }, [user]);

  // Get ticket counts by status
  const getTicketCounts = () => {
    const counts = {
      open: 0,
      inProgress: 0,
      resolved: 0,
      closed: 0
    };

    tickets.forEach(ticket => {
      switch (ticket.status) {
        case 'Open':
          counts.open++;
          break;
        case 'In Progress':
          counts.inProgress++;
          break;
        case 'Resolved':
          counts.resolved++;
          break;
        case 'Closed':
          counts.closed++;
          break;
        default:
          break;
      }
    });

    return counts;
  };

  const ticketCounts = getTicketCounts();

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{ticketCounts.open}</h3>
          <p>Open Tickets</p>
        </div>
        
        <div className="stat-card">
          <h3>{ticketCounts.inProgress}</h3>
          <p>In Progress</p>
        </div>
        
        <div className="stat-card">
          <h3>{ticketCounts.resolved}</h3>
          <p>Resolved</p>
        </div>
        
        <div className="stat-card">
          <h3>{ticketCounts.closed}</h3>
          <p>Closed</p>
        </div>
      </div>
      
      <div className="dashboard-content">
        <div className="dashboard-section">
          <h3>Quick Actions</h3>
          <div className="quick-actions">
            {user.role === 'end_user' && (
              <Link to="/create-ticket" className="btn btn-primary">
                Create New Ticket
              </Link>
            )}
            
            <Link to="/tickets" className="btn btn-secondary">
              View All Tickets
            </Link>
          </div>
        </div>
        
        <div className="dashboard-section">
          <h3>Recent Tickets</h3>
          {tickets.length === 0 ? (
            <p>No tickets found</p>
          ) : (
            <div className="ticket-list">
              {tickets.slice(0, 5).map(ticket => (
                <div key={ticket._id} className="ticket-item">
                  <h4>
                    <Link to={`/tickets/${ticket._id}`}>
                      {ticket.subject}
                    </Link>
                  </h4>
                  <p>{ticket.description.substring(0, 100)}...</p>
                  <div className="ticket-meta">
                    <span className={`status status-${ticket.status.toLowerCase().replace(' ', '-')}`}>
                      {ticket.status}
                    </span>
                    <span>Created: {new Date(ticket.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
