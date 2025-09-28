import React, { useState, useEffect, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import api from '../services/api';

const ProductForm = ({ product, onSave }) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(null);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const toast = useRef(null);

  useEffect(() => {
    if (product) {
      setTitle(product.title);
      setPrice(product.price);
      setDescription(product.description || '');
      setCategory(product.category || '');
      setImage(product.image || '');
    }
  }, [product]);

  const handleSubmit = async () => {
    if (!title || !price) {
      toast.current.show({ severity: 'warn', summary: 'Validation', detail: 'Title and Price required' });
      return;
    }
    const newProduct = { title, price, description, category, image };
    try {
      let res;
      if (product?.id) {
        res = await api.put(`/products/${product.id}`, newProduct);
      } else {
        res = await api.post('/products', newProduct);
      }
      onSave(res.data);
      toast.current.show({ severity: 'success', summary: 'Saved', detail: 'Product saved successfully' });
      setTitle(''); setPrice(null); setDescription(''); setCategory(''); setImage('');
    } catch {
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Failed to save product' });
    }
  };

  return (
    <div className="p-card p-mb-4">
      <Toast ref={toast} />
      <h3>{product ? 'Edit Product' : 'Add Product'}</h3>
      <div className="p-field">
        <label>Title</label>
        <InputText value={title} onChange={e => setTitle(e.target.value)} />
      </div>
      <div className="p-field">
        <label>Price</label>
        <InputNumber value={price} onValueChange={e => setPrice(e.value)} mode="currency" currency="INR" locale="en-IN"/>
      </div>
      <div className="p-field">
        <label>Description</label>
        <InputText value={description} onChange={e => setDescription(e.target.value)} />
      </div>
      <div className="p-field">
        <label>Category</label>
        <InputText value={category} onChange={e => setCategory(e.target.value)} />
      </div>
      <div className="p-field">
        <label>Image URL</label>
        <InputText value={image} onChange={e => setImage(e.target.value)} />
      </div>
      <Button label={product ? 'Update Product' : 'Add Product'} onClick={handleSubmit} className="p-mt-2" />
    </div>
  );
};

export default ProductForm;