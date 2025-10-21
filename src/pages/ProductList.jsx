import React, { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../redux/ProductSlice';
import ProductCard from '../components/ProductCard';

const ProductList = () => {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector((state) => state.products);
  const selectedCategory = useSelector((state) => state.category?.selected || 'All');

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const filteredProducts = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'All') return products;
    return products.filter((p) =>
      (p.category || '').toLowerCase().includes(selectedCategory.toLowerCase())
    );
  }, [products, selectedCategory]);

  if (loading) return <div className="container my-4"><h3>Loading products…</h3></div>;
  if (error) return <div className="container my-4"><h3 style={{ color: 'red' }}>{error}</h3></div>;

  return (
    <div className="container my-4">
      <h2>Products {selectedCategory !== 'All' && `(${selectedCategory})`}</h2>
      <div className="row g-3">
        {filteredProducts.map((product) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-12">
            <h4>No products found in "{selectedCategory}"</h4>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
