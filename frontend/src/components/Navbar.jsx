function Navbar({ openForm }) {
  return (
    <div className="navbar">

      <h1>🛒 ShopSphere</h1>

      <button
        className="add-btn"
        onClick={openForm}
      >
        ➕ Add Product
      </button>

    </div>
  );
}

export default Navbar;