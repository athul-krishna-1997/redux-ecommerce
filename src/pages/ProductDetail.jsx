import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const product = useSelector((state) =>
    state.products.items.find((p) => p.id === parseInt(productId))
  );

  if (!product) {
    return (
      <div className="container my-4">
        <h3>No product found</h3>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, 1);
    navigate('/cart');
  };

  return (
    <div className="container my-4">
      <div className="row">
        <div className="col-md-5">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
            style={{ objectFit: 'contain', maxHeight: 400 }}
          />
        </div>
        <div className="col-md-7">
          <h2>{product.title}</h2>
          <p className="text-muted">Category: {product.category}</p>
          <h4 className="text-success">${product.price}</h4>
          <p>{product.description}</p>
          <button className="btn btn-success me-2" onClick={handleAddToCart}>
            Add to cart
          </button>
          <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
