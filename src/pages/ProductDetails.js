import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import '../styles/ProductDetails.css';

function ProductDetails() {
  const params = useParams();
  const prodId = params.productId;
  const [queryParams] = useSearchParams();
  const price = queryParams.get('price');
  const brand = queryParams.get('brand');
  const [products, setProducts] = useState({});

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${prodId}`)
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, [prodId]);

  return (
    <div className="product-details-wrapper">
      <h2>Product Details</h2>
      <div className="product-details-content">
        <img src={products.image} alt="product" className="product-image" />
        <div className="product-info">
          <h3>{products.title}</h3>
          <p>{products.description}</p>
          <p>Price: ${products.price}</p>
          <p>{price} {brand}</p>
          <p><button class="buy-button">Buy now</button></p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;