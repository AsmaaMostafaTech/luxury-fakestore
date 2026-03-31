import { useContext } from "react";
import { LikesContext } from "../context/LikesContext";
import { Helmet } from "react-helmet";

export default function Likes() {
  const { likes } = useContext(LikesContext);

  return (
    <div className="container py-5">
      <Helmet>
        <title>Wishlist | FakeStore</title>
      </Helmet>

      <h2 className="wishlist-title mb-5">
        <i className="bi bi-heart-fill me-2"></i>
        My Wishlist
      </h2>

      {likes.length === 0 ? (
        <div className="wishlist-empty text-center">
          <i className="bi bi-heart fs-1 mb-3"></i>
          <p>No products in your wishlist yet</p>
        </div>
      ) : (
        <div className="row g-4">
          {likes.map((product) => (
            <div key={product.id} className="col-md-4 col-sm-6">
              <div className="wishlist-card">
                <div className="wishlist-img">
                  <img
                    src={product.image}
                    alt={product.title}
                  />
                </div>

                <div className="wishlist-body">
                  <h6 title={product.title}>{product.title}</h6>
                  <span className="wishlist-price">
                    ${product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
