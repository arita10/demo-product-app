import { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../utils/productStorage';

const ProductList = ({ onViewDetails, onEditProduct, onAddProduct, onCartUpdate, compact }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const allProducts = getProducts();
    setProducts(allProducts);
  };

  const handleDelete = (id, productName) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      deleteProduct(id);
      loadProducts();
    }
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    if (onCartUpdate) onCartUpdate();
    alert('Added to cart!');
  };

  const categories = ['all', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="product-list-container">
      <div className="page-header">
        <h1>Product Catalog</h1>
        <button onClick={onAddProduct} className="btn btn-primary">
          Add New Product
        </button>
      </div>

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-filter">
          <label>Category: </label>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="product-stats">
        <p>Showing {filteredProducts.length} of {products.length} products</p>
      </div>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <p>No products found</p>
          </div>
        ) : (
          filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.imageUrl} alt={product.name} />
                <span className="category-badge">{product.category}</span>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-description">
                  {product.description.substring(0, 80)}...
                </p>

                <div className="product-meta">
                  <span className="price">${product.price.toFixed(2)}</span>
                  <span className={`stock ${product.stock < 10 ? 'low' : ''}`}>
                    Stock: {product.stock}
                  </span>
                </div>

                <div className="product-actions">
                  <button
                    onClick={() => addToCart(product)}
                    className="btn btn-primary btn-sm"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => onViewDetails(product.id)}
                    className="btn btn-secondary btn-sm"
                  >
                    View
                  </button>
                  {!compact && (
                    <>
                      <button
                        onClick={() => onEditProduct(product.id)}
                        className="btn btn-info btn-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;
