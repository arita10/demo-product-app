import { useState, useEffect } from 'react';
import { getProducts } from '../utils/productStorage';

const HeroSlider = ({ onShopNow }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const allProducts = getProducts();
    setProducts(allProducts.slice(0, 4));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % products.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [products.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  if (products.length === 0) return null;

  return (
    <div className="hero-slider">
      <div className="slider-container" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {products.map((product, index) => (
          <div key={product.id} className="slide">
            <div className="slide-content">
              <div className="slide-text">
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <button onClick={onShopNow} className="btn btn-primary btn-large">
                  Shop Now - ${product.price.toFixed(2)}
                </button>
              </div>
              <div className="slide-image">
                <img src={product.imageUrl} alt={product.name} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="slider-nav prev" onClick={prevSlide}>
        &#8249;
      </button>
      <button className="slider-nav next" onClick={nextSlide}>
        &#8250;
      </button>

      <div className="slider-dots">
        {products.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
