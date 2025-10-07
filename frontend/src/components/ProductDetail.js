import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSneakerById } from '../api';
import '../styles/ProductDetail.css';

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sneaker, setSneaker] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSneaker = async () => {
      try {
        const response = await getSneakerById(id);
        setSneaker(response.data);
        if (response.data.sizes.length > 0) setSelectedSize(response.data.sizes[0]);
        if (response.data.colors.length > 0) setSelectedColor(response.data.colors[0]);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching sneaker:', error);
        setLoading(false);
      }
    };
    
    fetchSneaker();
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    
    addToCart({
      ...sneaker,
      selectedSize,
      selectedColor
    });
    
    alert('Added to cart!');
  };

  if (loading) {
    return <div className="loading">Loading product details...</div>;
  }

  if (!sneaker) {
    return <div className="error">Product not found</div>;
  }

  return (
    <div className="product-detail">
      <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
      
      <div className="detail-container">
        <div className="detail-image">
          <img src={sneaker.image} alt={sneaker.name} />
        </div>
        
        <div className="detail-info">
          <h1>{sneaker.name}</h1>
          <p className="brand">{sneaker.brand}</p>
          <p className="category-badge">{sneaker.category}</p>
          <h2 className="price">${sneaker.price}</h2>
          
          <div className="description">
            <h3>Description</h3>
            <p>{sneaker.description}</p>
          </div>

          <div className="size-selector">
            <h3>Select Size</h3>
            <div className="size-options">
              {sneaker.sizes.map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? 'active' : ''}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="color-selector">
            <h3>Select Color</h3>
            <div className="color-options">
              {sneaker.colors.map((color) => (
                <button
                  key={color}
                  className={selectedColor === color ? 'active' : ''}
                  onClick={() => setSelectedColor(color)}
                  style={{ backgroundColor: color.toLowerCase() }}
                  title={color}
                >
                  {selectedColor === color && '✓'}
                </button>
              ))}
            </div>
          </div>

          <div className="stock-info">
            <p>Stock: <strong>{sneaker.stock > 0 ? `${sneaker.stock} available` : 'Out of stock'}</strong></p>
          </div>

          <button 
            className="add-to-cart-btn" 
            onClick={handleAddToCart}
            disabled={sneaker.stock === 0}
          >
            {sneaker.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
