import React from 'react';
import ProductCard from '../components/ProductCard';

const mockProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 59.99,
    image: 'https://via.placeholder.com/200x120?text=Headphones',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 99.99,
    image: 'https://via.placeholder.com/200x120?text=Smart+Watch',
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: 29.99,
    image: 'https://via.placeholder.com/200x120?text=Speaker',
  },
];

const Home = () => (
  <main style={{ padding: '2rem' }}>
    <h2>Products</h2>
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {mockProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </main>
);

export default Home;
