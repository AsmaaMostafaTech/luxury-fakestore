import { useContext } from "react";
import { LikesContext } from "../context/LikesContext";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const { toggleLike, likes } = useContext(LikesContext);
  const { addToCart } = useContext(CartContext);

  const isLiked = likes.some(item => item.id === product.id);

  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="compact-product">

        <div className="compact-img">
          <img src={product.image} alt={product.title} />

          <div className="floating-actions">
            <button
              className={`icon-btn ${isLiked ? "liked" : ""}`}
              onClick={() => toggleLike(product)}
            >
              <i className="bi bi-heart-fill"></i>
            </button>

            <Link to={`/product/${product.id}`} className="icon-btn">
              <i className="bi bi-eye"></i>
            </Link>
          </div>
        </div>

        <div className="p-3 text-center">
          <h6 className="compact-title text-truncate">
            {product.title}
          </h6>

          <p className="compact-price">
            ${product.price}
          </p>

          <button
            className="compact-cart w-100"
            onClick={() => addToCart(product)}
          >
            <i className="bi bi-cart-plus me-1"></i>
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}
