import { useState, useEffect } from 'react';
import { getProductById } from '../utils/productStorage';

const ProductDetail = ({ productId, onBack, onEdit, onCartUpdate }) => {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (productId) {
      const foundProduct = getProductById(productId);
      setProduct(foundProduct);
    }
  }, [productId]);

  const addToCart = () => {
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

  if (!product) {
    return (
      <div className="product-detail-container">
        <div className="not-found">
          <h2>Product not found</h2>
          <button onClick={onBack} className="btn btn-primary">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <div className="detail-header">
        <button onClick={onBack} className="btn btn-secondary">
          Back to Products
        </button>
        <button onClick={() => onEdit(product.id)} className="btn btn-info">
          Edit Product
        </button>
      </div>

      <div className="product-detail">
        <div className="detail-image">
          <img src={product.imageUrl} alt={product.name} />
        </div>

        <div className="detail-content">
          <div className="detail-header-info">
            <h1>{product.name}</h1>
            <span className="category-badge">{product.category}</span>
          </div>

          <div className="price-section">
            <h2 className="price">${product.price.toFixed(2)}</h2>
            <div className={`stock-badge ${product.stock < 10 ? 'low-stock' : 'in-stock'}`}>
              {product.stock < 10 ? 'Low Stock' : 'In Stock'} ({product.stock} available)
            </div>
          </div>

          <div className="description-section">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-details-grid">
            <div className="detail-item">
              <span className="detail-label">Product ID:</span>
              <span className="detail-value">{product.id}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Category:</span>
              <span className="detail-value">{product.category}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Stock Quantity:</span>
              <span className="detail-value">{product.stock} units</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Price:</span>
              <span className="detail-value">${product.price.toFixed(2)}</span>
            </div>
            {product.createdAt && (
              <div className="detail-item">
                <span className="detail-label">Created:</span>
                <span className="detail-value">
                  {new Date(product.createdAt).toLocaleDateString()}
                </span>
              </div>
            )}
            {product.updatedAt && (
              <div className="detail-item">
                <span className="detail-label">Last Updated:</span>
                <span className="detail-value">
                  {new Date(product.updatedAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>

          <div className="action-buttons">
            <button onClick={addToCart} className="btn btn-primary btn-large">
              Add to Cart
            </button>
            <button onClick={() => onEdit(product.id)} className="btn btn-info btn-large">
              Edit Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
