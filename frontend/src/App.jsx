import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import DashboardCards from "./components/DashboardCards";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";

function App() {
  // Empty Product
  const emptyProduct = {
    name: "",
    price: "",
    category: "",
    description: "",
    image_url: "",
    stock_quantity: "",
  };

  // States
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [product, setProduct] = useState(emptyProduct);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // ==========================
  // GET PRODUCTS
  // ==========================
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ==========================
  // HANDLE INPUT
  // ==========================
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // CLEAR FORM
  // ==========================
  const clearForm = () => {
    setProduct(emptyProduct);
    setShowForm(false);
    setIsEdit(false);
  };

  // ==========================
  // OPEN ADD FORM
  // ==========================
  const openForm = () => {
    clearForm();
    setShowForm(true);
  };

  // ==========================
  // ADD PRODUCT
  // ==========================
  const addProduct = async () => {
    try {
      await fetch("http://127.0.0.1:8000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: product.name,
          price: Number(product.price),
          category: product.category,
          description: product.description,
          image_url: product.image_url,
          stock_quantity: Number(product.stock_quantity),
        }),
      });

      fetchProducts();
      clearForm();
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // EDIT PRODUCT
  // ==========================
  const editProduct = (item) => {
    setProduct(item);
    setIsEdit(true);
    setShowForm(true);
  };

  // ==========================
  // UPDATE PRODUCT
  // ==========================
  const updateProduct = async () => {
    try {
      await fetch(`http://127.0.0.1:8000/products/${product.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: product.name,
          price: Number(product.price),
          category: product.category,
          description: product.description,
          image_url: product.image_url,
          stock_quantity: Number(product.stock_quantity),
        }),
      });

      fetchProducts();
      clearForm();
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // DELETE PRODUCT
  // ==========================
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(`http://127.0.0.1:8000/products/${id}`, {
        method: "DELETE",
      });

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // FILTER PRODUCTS
  // ==========================
  const filteredProducts = products
    .filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter(
      (item) =>
        selectedCategory === "All" ||
        item.category === selectedCategory
    );

  return (
    <div className="container">
      {/* Navbar */}
      <Navbar openForm={openForm} />

      {/* Search + Category */}
      <div className="top-bar">
        <SearchBar search={search} setSearch={setSearch} />

        <CategoryFilter
          categories={[
            ...new Set(products.map((item) => item.category)),
          ]}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>

      {/* Dashboard */}
      <DashboardCards products={products} />

      {/* Popup Form */}
      {showForm && (
        <ProductForm
          product={product}
          handleChange={handleChange}
          onSave={isEdit ? updateProduct : addProduct}
          onCancel={clearForm}
          isEdit={isEdit}
        />
      )}

      {/* Product Cards */}
      <div className="products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onEdit={editProduct}
              onDelete={deleteProduct}
            />
          ))
        ) : (
          <h2 style={{ textAlign: "center", width: "100%" }}>
            No Products Found
          </h2>
        )}
      </div>
    </div>
  );
}

export default App;