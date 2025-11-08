import React, { useEffect, useState } from 'react';
import ProductList from './ProductList';
import ProductForm from './ProductForm';

const API_URL = 'http://localhost:8080/products';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);

  // Fetch products
  const fetchProducts = () => {
    setLoading(true);
    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setError('');
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add or update product
  const handleSave = (product) => {
    const method = product.id ? 'PUT' : 'POST';
    const url = product.id ? `${API_URL}/${product.id}` : API_URL;
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to save product');
        fetchProducts();
        setEditingProduct(null);
      })
      .catch(err => setError(err.message));
  };

  // Delete product
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete product');
        fetchProducts();
      })
      .catch(err => setError(err.message));
  };

  // Start editing
  const handleEdit = (product) => setEditingProduct(product);

  // Cancel editing
  const handleCancel = () => setEditingProduct(null);

  return (
    <div>
      <h2>Product Manager</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <ProductForm
            key={editingProduct ? editingProduct.id : 'new'}
            product={editingProduct}
            onSave={handleSave}
            onCancel={handleCancel}
          />
          <ProductList
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </>
      )}
    </div>
  );
};

export default ProductManager;
