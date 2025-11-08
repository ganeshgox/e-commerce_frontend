import React from 'react';

const ProductCard = ({ product }) => (
  <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16, margin: 8, width: 220 }}>
    <img src={product.image} alt={product.name} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 4 }} />
    <h3>{product.name}</h3>
    <p>${product.price.toFixed(2)}</p>
    <button style={{ background: '#282c34', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: 4 }}>
      Add to Cart
    </button>
  </div>
);

export default ProductCard;
