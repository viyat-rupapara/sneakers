import React, { useState, useEffect } from 'react';
import { getAllSneakers, createSneaker, updateSneaker, deleteSneaker } from '../../api';
import '../../styles/ProductManagement.css';

function ProductManagement() {
  const [sneakers, setSneakers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    description: '',
    image: '',
    sizes: '',
    colors: '',
    category: 'Casual',
    stock: '',
    featured: false
  });

  useEffect(() => {
    fetchSneakers();
  }, []);

  const fetchSneakers = async () => {
    try {
      const response = await getAllSneakers();
      setSneakers(response.data);
    } catch (error) {
      console.error('Error fetching sneakers:', error);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      sizes: formData.sizes.split(',').map(s => parseFloat(s.trim())),
      colors: formData.colors.split(',').map(c => c.trim())
    };

    try {
      if (editingId) {
        await updateSneaker(editingId, productData, token);
        alert('Product updated successfully!');
      } else {
        await createSneaker(productData, token);
        alert('Product created successfully!');
      }
      
      fetchSneakers();
      resetForm();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product');
    }
  };

  const handleEdit = (sneaker) => {
    setFormData({
      name: sneaker.name,
      brand: sneaker.brand,
      price: sneaker.price,
      description: sneaker.description,
      image: sneaker.image,
      sizes: sneaker.sizes.join(', '),
      colors: sneaker.colors.join(', '),
      category: sneaker.category,
      stock: sneaker.stock,
      featured: sneaker.featured
    });
    setEditingId(sneaker._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await deleteSneaker(id, token);
        alert('Product deleted successfully!');
        fetchSneakers();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      brand: '',
      price: '',
      description: '',
      image: '',
      sizes: '',
      colors: '',
      category: 'Casual',
      stock: '',
      featured: false
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="product-management">
      <div className="management-header">
        <h1>Product Management</h1>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add New Product'}
        </button>
      </div>

      {showForm && (
        <form className="product-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
          
          <div className="form-row">
            <div className="form-group">
              <label>Product Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Brand *</label>
              <input type="text" name="brand" value={formData.brand} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price ($) *</label>
              <input type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Stock *</label>
              <input type="number" name="stock" value={formData.stock} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required rows="3" />
          </div>

          <div className="form-group">
            <label>Image URL *</label>
            <input type="url" name="image" value={formData.image} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Sizes (comma separated) *</label>
              <input type="text" name="sizes" value={formData.sizes} onChange={handleChange} placeholder="7, 8, 9, 10" required />
            </div>
            <div className="form-group">
              <label>Colors (comma separated) *</label>
              <input type="text" name="colors" value={formData.colors} onChange={handleChange} placeholder="Black, White, Red" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="Running">Running</option>
                <option value="Basketball">Basketball</option>
                <option value="Casual">Casual</option>
                <option value="Training">Training</option>
                <option value="Lifestyle">Lifestyle</option>
              </select>
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} />
                Featured Product
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">{editingId ? 'Update' : 'Create'} Product</button>
            <button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button>
          </div>
        </form>
      )}

      <div className="products-list">
        <h2>All Products ({sneakers.length})</h2>
        <div className="products-grid">
          {sneakers.map((sneaker) => (
            <div key={sneaker._id} className="product-item">
              <img src={sneaker.image} alt={sneaker.name} />
              <div className="product-item-info">
                <h3>{sneaker.name}</h3>
                <p className="brand">{sneaker.brand}</p>
                <p className="price">${sneaker.price}</p>
                <p className="stock">Stock: {sneaker.stock}</p>
                <p className="category">{sneaker.category}</p>
                {sneaker.featured && <span className="featured-badge">Featured</span>}
              </div>
              <div className="product-actions">
                <button className="edit-btn" onClick={() => handleEdit(sneaker)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(sneaker._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductManagement;
