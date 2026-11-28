import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext/AuthProvider"; // import context
import "./FanzoneComponent.css";

const FanzoneComponent = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const { loggedIn } = useContext(AuthContext); // use context for login
  const navigate = useNavigate();

  // Fetch products from backend API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/products");
        if (!res.ok) throw new Error("Failed to load products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Add product to cart
  const addToCart = (product) => {
    if (!loggedIn) {
      setShowLoginPopup(true);
      return;
    }

    const currentCart = JSON.parse(localStorage.getItem("checkoutCart")) || [];
    const existingIndex = currentCart.findIndex((item) => item.id === product.id);

    if (existingIndex >= 0) {
      currentCart[existingIndex].quantity += 1;
    } else {
      currentCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("checkoutCart", JSON.stringify(currentCart));
  };

  // Handle checkout
  const handleConfirmAndPay = () => {
    if (!loggedIn) {
      setShowLoginPopup(true);
      return;
    }
    navigate("/checkout");
  };

  if (loading) return <p className="loading">Loading products...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="product-container">
      <h2 className="title">Available Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            handleConfirmAndPay={handleConfirmAndPay}
          />
        ))}
      </div>

      {showLoginPopup && (
        <div className="login-popup">
          <div className="popup-content">
            <h3>⚠️ You need to log in first!</h3>
            <p>Please login to add products to cart or proceed to checkout.</p>
            <button onClick={() => setShowLoginPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ProductCard component stays the same
const ProductCard = ({ product, addToCart, handleConfirmAndPay }) => {
  const [imgError, setImgError] = useState(false);

  const imageSrc = imgError
    ? "/no-image.png"
    : product.imageUrl?.startsWith("http")
    ? product.imageUrl
    : `http://localhost:8080/${product.imageUrl}`;

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={imageSrc}
          alt={product.name}
          className="product-image"
          onError={() => setImgError(true)}
        />
      </div>
      <h3>{product.name}</h3>
      <p>
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(product.price)}
      </p>
      <div className="product-buttons">
        <button onClick={() => addToCart(product)}>Add to Cart</button>
        <button onClick={handleConfirmAndPay}>Pay</button>
      </div>
    </div>
  );
};

export default FanzoneComponent;
