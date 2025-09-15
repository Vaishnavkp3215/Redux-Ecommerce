import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchProducts,
  selectProducts,
  selectProductStatus,
  selectProductError,
} from "../redux/slices/productSlice";
import { addToCart } from "../redux/slices/cartSlice";
import { useLocation, useNavigate } from "react-router-dom";
import '../styles/Products.css';

function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductStatus);
  const error = useSelector(selectProductError);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchTerm = searchParams.get("search") || "";

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const filteredProducts = searchTerm
    ? products.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : products;

  if (status === "loading") return <h3>Loading products...</h3>;
  if (status === "failed") return <h3>Error: {error}</h3>;

  return (
    <div className="products-container">
      <h2 className="products-title">Product List</h2>
      <div className="products-grid">
        {filteredProducts.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.title} />
            <h3 className="product-title">{p.title}</h3>
            <p className="product-price">Price: ${p.price}</p>

            <div className="product-buttons">
              <button className="add-btn" onClick={() => dispatch(addToCart(p))}>
                Add to Cart
              </button>
              <button
                className="buy-btn"
                onClick={() => {
                  dispatch(addToCart(p));
                  navigate("/cart");
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
