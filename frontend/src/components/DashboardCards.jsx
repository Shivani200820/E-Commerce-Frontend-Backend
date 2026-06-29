function DashboardCards({ products }) {
  const totalProducts = products.length;

  const totalCategories = new Set(
    products.map((product) => product.category)
  ).size;

  const inventoryValue = products.reduce(
    (total, product) =>
      total + product.price * product.stock_quantity,
    0
  );

  const lowStock = products.filter(
    (product) => product.stock_quantity < 10
  ).length;

  return (
    <div className="dashboard">

      <div className="dashboard-card">
        <h2>📦</h2>
        <h3>{totalProducts}</h3>
        <p>Total Products</p>
      </div>

      <div className="dashboard-card">
        <h2>📂</h2>
        <h3>{totalCategories}</h3>
        <p>Categories</p>
      </div>

      <div className="dashboard-card">
        <h2>💰</h2>
        <h3>₹ {inventoryValue}</h3>
        <p>Inventory Value</p>
      </div>

      <div className="dashboard-card">
        <h2>⚠️</h2>
        <h3>{lowStock}</h3>
        <p>Low Stock</p>
      </div>

    </div>
  );
}

export default DashboardCards;