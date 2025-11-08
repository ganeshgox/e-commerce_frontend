
import React from 'react';

const ProductList = ({ products, onEdit, onDelete }) => (
  <div>
    <h3>Products</h3>
    {products.length === 0 ? (
      <div>No products found.</div>
    ) : (
      <table border="1" cellPadding="8" style={{ width: '100%', marginTop: 10 }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price ($)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(prod => (
            <tr key={prod.id}>
              <td>{prod.name}</td>
              <td>{prod.description}</td>
              <td>{prod.price}</td>
              <td>
                <button onClick={() => onEdit(prod)}>Edit</button>
                <button onClick={() => onDelete(prod.id)} style={{ marginLeft: 8 }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

export default ProductList;
