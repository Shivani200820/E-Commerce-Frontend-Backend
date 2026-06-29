function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="card">

      <img
        src={product.image_url}
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <p><b>Price:</b> ₹{product.price}</p>

      <p><b>Category:</b> {product.category}</p>

      <p>{product.description}</p>

      <p>
        <b>Stock:</b> {product.stock_quantity}
      </p>

      <button
        className="edit-btn"
        onClick={() => onEdit(product)}
      >
        Edit
      </button>

      <button
        className="delete-btn"
        onClick={() => onDelete(product.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default ProductCard;