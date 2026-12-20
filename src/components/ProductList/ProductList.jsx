import React, { useContext } from "react";
import "./ProductList.css";
import { StoreContext } from "../context/Store";
import ProductItem from "../ProductItem/ProductItem";

const ProductList = () => {
  const { products, loading } = useContext(StoreContext);
  if (loading) {
    return <div className="loader"></div>;
  }
  return (
    <div className="container mt-5">
      <h3>All Products</h3>
      <div className="row">
        {products.map((product) => (
          <ProductItem product={product} key={product.id}></ProductItem>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
