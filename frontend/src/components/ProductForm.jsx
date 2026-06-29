function ProductForm({
  product,
  handleChange,
  onSave,
  onCancel,
  isEdit,
}) {
  return (
    <div className="overlay">

      <div className="popup">

        <h2>
          {isEdit ? "Edit Product" : "Add Product"}
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image_url"
          placeholder="Image URL"
          value={product.image_url}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock_quantity"
          placeholder="Stock Quantity"
          value={product.stock_quantity}
          onChange={handleChange}
        />

        <div className="buttons">

          <button onClick={onSave}>
            {isEdit ? "Update Product" : "Save Product"}
          </button>

          <button
            className="cancel"
            onClick={onCancel}
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductForm;