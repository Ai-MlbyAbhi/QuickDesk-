import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { categoryService } from '../services/api';

const ManageCategories = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryService.getCategories();
        setCategories(res.data);
      } catch (err) {
        setError('Failed to fetch categories');
      } finally {
        setLoading(false);
      }
    };

    if (user && user.role === 'admin') {
      fetchCategories();
    }
  }, [user]);

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      if (editingId) {
        // Update existing category
        const res = await categoryService.updateCategory(editingId, formData);
        setCategories(categories.map(cat => 
          cat._id === editingId ? res.data : cat
        ));
        setEditingId(null);
      } else {
        // Create new category
        const res = await categoryService.createCategory(formData);
        setCategories([...categories, res.data]);
      }
      
      setFormData({ name: '', description: '' });
    } catch (err) {
      setError('Failed to save category');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (category) => {
    setFormData({
      name: category.name,
      description: category.description,
    });
    setEditingId(category._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return;
    }

    try {
      await categoryService.deleteCategory(id);
      setCategories(categories.filter(cat => cat._id !== id));
    } catch (err) {
      setError('Failed to delete category');
    }
  };

  const handleCancelEdit = () => {
    setFormData({ name: '', description: '' });
    setEditingId(null);
  };

  if (user && user.role !== 'admin') {
    return <div className="alert alert-danger">Access denied. Admins only.</div>;
  }

  if (loading) {
    return <div>Loading categories...</div>;
  }

  return (
    <div className="manage-categories">
      <h2>Manage Categories</h2>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <form onSubmit={onSubmit} className="category-form">
        <h3>{editingId ? 'Edit Category' : 'Add New Category'}</h3>
        
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={onChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={onChange}
            rows="3"
          ></textarea>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Saving...' : (editingId ? 'Update' : 'Create')}
          </button>
          
          {editingId && (
            <button 
              type="button" 
              onClick={handleCancelEdit}
              className="btn btn-outline"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      
      <div className="categories-list">
        <h3>Existing Categories</h3>
        
        {categories.length === 0 ? (
          <p>No categories found</p>
        ) : (
          <div className="category-items">
            {categories.map(category => (
              <div key={category._id} className="category-item">
                <div className="category-info">
                  <h4>{category.name}</h4>
                  <p>{category.description}</p>
                </div>
                <div className="category-actions">
                  <button 
                    onClick={() => handleEdit(category)}
                    className="btn btn-outline"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(category._id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageCategories;
