import React from "react";
import { useNavigate } from "react-router-dom";

const ProductItem = ({ product }) => {
  const navigate = useNavigate();
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 p-3">
        <img
          src={product.image}
          alt=""
          className="card-img-top"
          style={{ height: "200px", objectFit: "contain" }}
        />

        <div className="card-body">
          <h6 className="card-title">{product.title}</h6>

          <p className="card-text fw-bold">${product.price}</p>

          <button
            className="btn btn-dark w-100"
            onClick={() => navigate(`/viewdetails/${product.id}`)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
