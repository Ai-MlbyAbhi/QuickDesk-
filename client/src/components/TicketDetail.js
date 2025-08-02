import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ticketService } from '../services/api';

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentError, setCommentError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await ticketService.getTicket(id);
        setTicket(res.data);
        setComments(res.data.comments || []);
      } catch (err) {
        setError('Failed to fetch ticket');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTicket();
    }
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    setCommentError('');
    
    if (!newComment.trim()) {
      setCommentError('Comment cannot be empty');
      return;
    }
    
    try {
      const res = await ticketService.addComment(id, {
        text: newComment,
        isInternal: isInternal && (user.role === 'agent' || user.role === 'admin')
      });
      
      setComments(res.data.comments);
      setNewComment('');
      setIsInternal(false);
    } catch (err) {
      setCommentError('Failed to add comment');
    }
  };

  const handleStatusChange = async (newStatus) => {
    if (user.role !== 'agent' && user.role !== 'admin') return;
    
    setUpdating(true);
    try {
      const res = await ticketService.updateTicket(id, { status: newStatus });
      setTicket(res.data);
    } catch (err) {
      setError('Failed to update ticket status');
    } finally {
      setUpdating(false);
    }
  };

  const handleAssignToMe = async () => {
    if (user.role !== 'agent' && user.role !== 'admin') return;
    
    setUpdating(true);
    try {
      const res = await ticketService.updateTicket(id, { assignedTo: user._id });
      setTicket(res.data);
    } catch (err) {
      setError('Failed to assign ticket');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <div>Loading ticket...</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!ticket) {
    return <div>Ticket not found</div>;
  }

  // Check if user is authorized to view this ticket
  if (user.role === 'end_user' && ticket.user._id !== user._id) {
    return <div className="alert alert-danger">Not authorized to view this ticket</div>;
  }

  return (
    <div className="ticket-detail">
      <div className="ticket-header">
        <h2>{ticket.subject}</h2>
        <div className="ticket-status-actions">
          <span className={`status status-${ticket.status.toLowerCase().replace(' ', '-')}`}>
            {ticket.status}
          </span>
          
          {(user.role === 'agent' || user.role === 'admin') && (
            <div className="status-buttons">
              <button 
                onClick={() => handleStatusChange('Open')}
                disabled={updating}
                className="btn btn-outline"
              >
                Open
              </button>
              <button 
                onClick={() => handleStatusChange('In Progress')}
                disabled={updating}
                className="btn btn-outline"
              >
                In Progress
              </button>
              <button 
                onClick={() => handleStatusChange('Resolved')}
                disabled={updating}
                className="btn btn-outline"
              >
                Resolved
              </button>
              <button 
                onClick={() => handleStatusChange('Closed')}
                disabled={updating}
                className="btn btn-outline"
              >
                Closed
              </button>
              
              {!ticket.assignedTo && (
                <button 
                  onClick={handleAssignToMe}
                  disabled={updating}
                  className="btn btn-primary"
                >
                  Assign to Me
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="ticket-info">
        <div className="ticket-meta">
          <p><strong>Created by:</strong> {ticket.user.name}</p>
          <p><strong>Category:</strong> {ticket.category}</p>
          <p><strong>Priority:</strong> {ticket.priority}</p>
          <p><strong>Created:</strong> {new Date(ticket.createdAt).toLocaleString()}</p>
          {ticket.assignedTo && (
            <p><strong>Assigned to:</strong> {ticket.assignedTo.name}</p>
          )}
        </div>
        
        <div className="ticket-description">
          <h3>Description</h3>
          <p>{ticket.description}</p>
        </div>
        
        {ticket.attachment && (
          <div className="ticket-attachment">
            <h3>Attachment</h3>
            <a href={ticket.attachment} target="_blank" rel="noopener noreferrer">
              View Attachment
            </a>
          </div>
        )}
      </div>
      
      <div className="ticket-comments">
        <h3>Comments</h3>
        
        <div className="comments-list">
          {comments.length === 0 ? (
            <p>No comments yet</p>
          ) : (
            comments.map(comment => (
              <div 
                key={comment._id} 
                className={`comment ${comment.isInternal ? 'internal' : ''}`}
              >
                <div className="comment-header">
                  <strong>{comment.user.name}</strong>
                  <span>{new Date(comment.createdAt).toLocaleString()}</span>
                  {comment.isInternal && (
                    <span className="internal-badge">Internal</span>
                  )}
                </div>
                <p>{comment.text}</p>
              </div>
            ))
          )}
        </div>
        
        <form onSubmit={handleAddComment} className="comment-form">
          <div className="form-group">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              rows="3"
            ></textarea>
          </div>
          
          {(user.role === 'agent' || user.role === 'admin') && (
            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  checked={isInternal}
                  onChange={(e) => setIsInternal(e.target.checked)}
                />
                Internal Note (only visible to agents and admins)
              </label>
            </div>
          )}
          
          {commentError && <div className="alert alert-danger">{commentError}</div>}
          
          <button type="submit" className="btn btn-primary">
            Add Comment
          </button>
        </form>
      </div>
    </div>
  );
};

export default TicketDetail;
