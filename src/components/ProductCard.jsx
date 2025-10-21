import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="card h-100">
      <img src={product.image} className="card-img-top p-3" style={{ height: 180, objectFit: 'contain' }} alt={product.title} />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{product.title.length > 60 ? product.title.slice(0, 60) + '...' : product.title}</h6>
        <div className="mt-auto">
          <p className="fw-bold">${product.price}</p>
          <Link to={`/products/${product.id}`} className="btn btn-primary btn-sm">Details</Link>
        </div>
      </div>
    </div>
  );
}
