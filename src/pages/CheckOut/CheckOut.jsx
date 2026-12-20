import React, { useContext } from "react";
import { StoreContext } from "../../components/context/Store";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cartItems, clearCart } = useContext(StoreContext);
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const handleOrder = (e) => {
    e.preventDefault();

    alert("Your order has been placed successfully!");

    clearCart();
    navigate("/");
  };

  if (cartItems.length === 0) {
    return <h3 className="text-center mt-5">Your Cart is Empty</h3>;
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4">Checkout</h2>

      <div className="row">
        <div className="col-md-7">
          <div className="card p-4 shadow-sm">
            <h4 className="mb-3">Delivery Details</h4>

            <form onSubmit={handleOrder}>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Full Name"
                required
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email Address"
                required
              />

              <input
                type="tel"
                className="form-control mb-3"
                placeholder="Phone Number"
                required
              />

              <textarea
                className="form-control mb-3"
                placeholder="Full Delivery Address"
                rows="3"
                required
              ></textarea>

              <h5 className="mb-3">Payment Method</h5>

              <div className="form-check mb-3">
                <input
                  type="radio"
                  className="form-check-input"
                  name="payment"
                  id="cod"
                  defaultChecked
                />
                <label className="form-check-label" htmlFor="cod">
                  Cash on Delivery
                </label>
              </div>

              <button type="submit" className="btn btn-dark w-100">
                Place Order
              </button>
            </form>
          </div>
        </div>

        <div className="col-md-5 mt-4 mt-md-0">
          <div className="card p-4 shadow-sm">
            <h4 className="mb-3">Order Summary</h4>

            {cartItems.map((item) => (
              <div
                className="d-flex justify-content-between mb-3"
                key={item.id}
              >
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}

            <hr />

            <div className="d-flex justify-content-between">
              <h5>Total Amount</h5>
              <h5 className="text-success">${totalAmount.toFixed(2)}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
