import React, { useState, useEffect } from 'react';

const initialState = { name: '', description: '', price: '' };

const ProductForm = ({ product, onSave, onCancel }) => {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (product) setForm(product);
    else setForm(initialState);
  }, [product]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    onSave({ ...form, price: parseFloat(form.price) });
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <input
        name="price"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        required
        min="0"
        step="0.01"
      />
      <button type="submit">{product ? 'Update' : 'Add'} Product</button>
      {product && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
};

export default ProductForm;
