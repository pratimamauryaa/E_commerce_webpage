import React, { useContext, useState } from "react";
import { StoreContext } from "../context/Store";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const ViewDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading, addToCart } = useContext(StoreContext);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => item.id === Number(id));

  if (loading) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  if (!products) {
    return <h3 className="text-center mt-5">product not found</h3>;
  }

  return (
    <div className="container my-5">
      <div className="card shadow mx-auto" style={{ maxWidth: "1000px" }}>
        <div className="row g-0 align-itens-center">
          <div className="col-md-5 p-4 text-center">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{ height: "350px", objectFit: "contain" }}
            ></img>
          </div>

          <div className="col md-7">
            <div className="card-body p-4">
              <h3>{product.title}</h3>
              <p className="text-muted text-capitalize">{product.category}</p>

              <h4 className="text-success">${product.price}</h4>
              <p>${product.description}</p>
              <div className="d-flex align-items-center mb-3">
                <button
                  className="btn btn-outline-dark"
                  disabled={quantity === 1}
                  onClick={() => setQuantity(quantity - 1)}
                >
                  -
                </button>

                <span className="mx-3">{quantity}</span>

                <button
                  className="btn btn-outline-dark"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
              <button
                className="btn btn-dark me-2"
                onClick={() => {
                  addToCart(product, quantity);
                  navigate("/cart");
                }}
              >
                Add to Cart
              </button>

              <button className="btn btn-outline-danger">Wishlist</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ViewDetails;
