import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ticketService } from '../services/api';
import { Link } from 'react-router-dom';

const TicketList = () => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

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
        setFilteredTickets(res.data);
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

  useEffect(() => {
    let result = tickets;
    
    // Apply status filter
    if (filter !== 'all') {
      result = result.filter(ticket => ticket.status === filter);
    }
    
    // Apply search filter
    if (search) {
      const searchTerm = search.toLowerCase();
      result = result.filter(ticket => 
        ticket.subject.toLowerCase().includes(searchTerm) ||
        ticket.description.toLowerCase().includes(searchTerm) ||
        ticket.category.toLowerCase().includes(searchTerm)
      );
    }
    
    setFilteredTickets(result);
  }, [filter, search, tickets]);

  if (loading) {
    return <div>Loading tickets...</div>;
  }

  return (
    <div className="ticket-list-container">
      <div className="ticket-list-header">
        <h2>Tickets</h2>
        
        {user.role === 'end_user' && (
          <Link to="/create-ticket" className="btn btn-primary">
            Create New Ticket
          </Link>
        )}
      </div>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="ticket-filters">
        <div className="form-group">
          <input
            type="text"
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="form-group">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>
      
      <div className="ticket-list">
        {filteredTickets.length === 0 ? (
          <p>No tickets found</p>
        ) : (
          filteredTickets.map(ticket => (
            <div key={ticket._id} className="ticket-item">
              <h3>
                <Link to={`/tickets/${ticket._id}`}>
                  {ticket.subject}
                </Link>
              </h3>
              <p>{ticket.description.substring(0, 150)}...</p>
              <div className="ticket-meta">
                <span className={`status status-${ticket.status.toLowerCase().replace(' ', '-')}`}>
                  {ticket.status}
                </span>
                <span>Category: {ticket.category}</span>
                <span>Priority: {ticket.priority}</span>
                <span>Created: {new Date(ticket.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TicketList;
