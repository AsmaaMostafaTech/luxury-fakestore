import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Loader from './Loader';
export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const getProduct = async () => {
        try {
            const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
            setProduct(res.data);
        } catch (err) {
            console.error(err);
        }
    };



    useEffect(() => {
        getProduct();
    }, [id]);




    if (!product) return <Loader />;
return (
  <div className="container my-5">
    <div className="product-details-card">

      <div className="row align-items-center">

        {/* Image */}
        <div className="col-md-5 mb-4 mb-md-0">
          <div className="details-img">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
            />
          </div>
        </div>

        {/* Info */}
        <div className="col-md-7">
          <span className="details-category">
            {product.category}
          </span>

          <h2 className="details-title">
            {product.title}
          </h2>

          <p className="details-desc">
            {product.description}
          </p>

          <h3 className="details-price">
            ${product.price}
          </h3>

          <div className="details-actions">
            <button className="details-cart">
              <i className="bi bi-cart-plus me-2"></i>
              Add to Cart
            </button>

            <button className="details-wishlist">
              <i className="bi bi-heart"></i>
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
);

}