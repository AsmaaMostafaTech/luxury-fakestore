import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Helmet } from "react-helmet";

export default function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div className="container py-5">
      <Helmet>
        <title>Cart | FakeStore</title>
      </Helmet>

      <h2 className="cart-title mb-5">
        🛒 Shopping Cart
      </h2>

      {cart.length === 0 ? (
        <div className="cart-empty text-center">
          <i className="bi bi-cart-x fs-1 mb-3"></i>
          <p>Your cart is empty</p>
        </div>
      ) : (
        <div className="row g-4">
          {cart.map((item) => (
            <div key={item.id} className="col-lg-4 col-md-6">
              <div className="cart-card">

                <div className="cart-img">
                  <img
                    src={item.image}
                    alt={item.title}
                  />
                </div>

                <div className="cart-body">
                  <h6 title={item.title}>
                    {item.title}
                  </h6>

                  <div className="cart-info">
                    <span className="cart-price">
                      ${item.price}
                    </span>

                    <span className="cart-qty">
                      Qty: {item.quantity}
                    </span>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
