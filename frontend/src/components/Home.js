import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllSneakers } from '../api';
import '../styles/Home.css';

function Home() {
  const [sneakers, setSneakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchSneakers();
  }, []);

  const fetchSneakers = async () => {
    try {
      const response = await getAllSneakers();
      setSneakers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching sneakers:', error);
      setLoading(false);
    }
  };

  const filteredSneakers = filter === 'all' 
    ? sneakers 
    : sneakers.filter(sneaker => sneaker.category === filter);

  if (loading) {
    return <div className="loading">Loading awesome sneakers...</div>;
  }

  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Stylish Sneakers</h1>
        <p>Step into style with our premium collection</p>
      </div>

      <div className="filter-section">
        <h2>Shop by Category</h2>
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'Running' ? 'active' : ''} 
            onClick={() => setFilter('Running')}
          >
            Running
          </button>
          <button 
            className={filter === 'Basketball' ? 'active' : ''} 
            onClick={() => setFilter('Basketball')}
          >
            Basketball
          </button>
          <button 
            className={filter === 'Casual' ? 'active' : ''} 
            onClick={() => setFilter('Casual')}
          >
            Casual
          </button>
          <button 
            className={filter === 'Training' ? 'active' : ''} 
            onClick={() => setFilter('Training')}
          >
            Training
          </button>
          <button 
            className={filter === 'Lifestyle' ? 'active' : ''} 
            onClick={() => setFilter('Lifestyle')}
          >
            Lifestyle
          </button>
        </div>
      </div>

      <div className="products-container">
        {filteredSneakers.length === 0 ? (
          <p className="no-products">No sneakers available. Admin should add products!</p>
        ) : (
          filteredSneakers.map((sneaker) => (
            <Link to={`/product/${sneaker._id}`} key={sneaker._id} className="product-card">
              <div className="product-image">
                <img src={sneaker.image} alt={sneaker.name} />
                {sneaker.featured && <span className="featured-badge">Featured</span>}
              </div>
              <div className="product-info">
                <h3>{sneaker.name}</h3>
                <p className="brand">{sneaker.brand}</p>
                <p className="price">${sneaker.price}</p>
                <span className="category-badge">{sneaker.category}</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
