import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../../components/context/Store";

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart } =
    useContext(StoreContext);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return <h3 className="text-center mt-5">Your Cart is Empty</h3>;
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4">My Cart</h2>

      {cartItems.map((item) => (
        <div className="card mb-3 p-3" key={item.id}>
          <div className="row align-items-center">
            <div className="col-md-2 text-center">
              <img
                src={item.image}
                alt={item.title}
                style={{
                  height: "100px",
                  width: "100%",
                  objectFit: "contain",
                }}
              />
            </div>

            <div className="col-md-6">
              <h5>{item.title}</h5>

              <p>${item.price}</p>

              <button
                className="btn btn-dark btn-sm"
                disabled={item.quantity === 1}
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>

              <span className="mx-3">{item.quantity}</span>

              <button
                className="btn btn-dark btn-sm"
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>

              <br />

              <button
                className="btn btn-danger btn-sm mt-3"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>

            <div className="col-md-4">
              <h5>Total: ${(item.price * item.quantity).toFixed(2)}</h5>
            </div>
          </div>
        </div>
      ))}

      <div className="text-end mt-4">
        <h3>Grand Total: ${totalAmount.toFixed(2)}</h3>

        <button
          className="btn btn-dark w-100"
          onClick={() => navigate("/checkout")}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
