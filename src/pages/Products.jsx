import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Toast } from "primereact/toast";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [showDialog, setShowDialog] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [form, setForm] = useState({
    title: "",
    price: 0,
    description: "",
    category: "",
    image: ""
  });
  const toast = useRef(null);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products?limit=5");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      toast.current.show({ severity: "error", summary: "Error", detail: "Failed to fetch products" });
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openDialog = (product = null) => {
    if (product) {
      setCurrentProduct(product);
      setForm({
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image
      });
    } else {
      setCurrentProduct(null);
      setForm({ title: "", price: 0, description: "", category: "", image: "" });
    }
    setShowDialog(true);
  };

  const handleSubmit = async () => {
    try {
      if (currentProduct) {
        const res = await axios.put(`https://fakestoreapi.com/products/${currentProduct.id}`, form);
        setProducts(products.map(p => (p.id === currentProduct.id ? res.data : p)));
        toast.current.show({ severity: "success", summary: "Updated", detail: "Product updated!" });
      } else {
        const res = await axios.post("https://fakestoreapi.com/products", form);
        setProducts([...products, res.data]);
        toast.current.show({ severity: "success", summary: "Added", detail: "Product added!" });
      }
      setShowDialog(false);
    } catch (err) {
      console.error(err);
      toast.current.show({ severity: "error", summary: "Error", detail: "Action failed" });
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`);
      setProducts(products.filter(p => p.id !== id));
      toast.current.show({ severity: "success", summary: "Deleted", detail: "Product deleted!" });
    } catch (err) {
      console.error(err);
      toast.current.show({ severity: "error", summary: "Error", detail: "Delete failed" });
    }
  };

  return (
    <div>
      <Toast ref={toast} />
      <h2>Products</h2>
      <Button label="Add Product" icon="pi pi-plus" className="p-button-success p-mb-3" onClick={() => openDialog()} />

      {products.map(p => (
        <div key={p.id} className="p-d-flex p-ai-center p-jc-between p-p-2 p-mb-2 p-shadow-1">
          <div className="p-d-flex p-ai-center">
            <img src={p.image} alt={p.title} width={50} className="p-mr-2" />
            <div>
              <h4>{p.title}</h4>
              <p>₹{p.price.toLocaleString("en-IN")}</p>
            </div>
          </div>
          <div>
            <Button icon="pi pi-pencil" className="p-button-warning p-mr-2" onClick={() => openDialog(p)} />
            <Button icon="pi pi-trash" className="p-button-danger" onClick={() => handleDelete(p.id)} />
          </div>
        </div>
      ))}

      <Dialog header={currentProduct ? "Edit Product" : "Add Product"} visible={showDialog} style={{ width: "400px" }} modal onHide={() => setShowDialog(false)}>
        <div className="p-field p-mb-2">
          <label>Title</label>
          <InputText value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Enter product title" />
        </div>
        <div className="p-field p-mb-2">
          <label>Price</label>
          <InputNumber
            value={form.price}
            onValueChange={(e) => setForm({ ...form, price: e.value })}
            mode="currency"
            currency="INR"
            locale="en-IN"
            placeholder="Enter price in ₹"
          />
        </div>
        <div className="p-field p-mb-2">
          <label>Description</label>
          <InputText value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Enter product description" />
        </div>
        <div className="p-field p-mb-2">
          <label>Category</label>
          <InputText value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Enter category" />
        </div>
        <div className="p-field p-mb-2">
          <label>Image URL</label>
          <InputText value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Enter image URL" />
        </div>
        <Button label={currentProduct ? "Update" : "Add"} className="p-button-success" onClick={handleSubmit} />
      </Dialog>
    </div>
  );
};

export default Products;