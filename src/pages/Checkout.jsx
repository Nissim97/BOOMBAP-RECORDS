import React, { useState } from "react";

const Checkout = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    zip: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order Submitted:", formData);
    setSuccessMessage("Order received successfully!");

    setTimeout(() => {
      setSuccessMessage("");
    }, 5000);

    setFormData({
      fullName: "",
      address: "",
      city: "",
      zip: "",
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
    });
  };

  return (
    <div className="page-flex">
      <div className="checkout-page">
        <h2 className="checkout-title">Checkout</h2>

        {successMessage && (
          <div
            style={{
              backgroundColor: "#d4edda",
              color: "#155724",
              padding: "10px 15px",
              borderRadius: "5px",
              marginBottom: "1rem",
              border: "1px solid #c3e6cb",
              textAlign: "center",
              fontWeight: "600",
            }}
          >
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="shipping-info">
            <h4 className="section-title">Shipping Info</h4>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                className="form-control"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                className="form-control"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group half">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  className="form-control"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group half">
                <label>ZIP</label>
                <input
                  type="text"
                  name="zip"
                  className="form-control"
                  value={formData.zip}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="payment-info">
            <h4 className="section-title">Payment Info</h4>

            <div className="form-group">
              <label>Name on Card</label>
              <input
                type="text"
                name="cardName"
                className="form-control"
                value={formData.cardName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Card Number</label>
              <input
                type="text"
                name="cardNumber"
                className="form-control"
                value={formData.cardNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group half">
                <label>Expiry</label>
                <input
                  type="text"
                  name="expiry"
                  className="form-control"
                  placeholder="MM/YY"
                  value={formData.expiry}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group half">
                <label>CVV</label>
                <input
                  type="text"
                  name="cvv"
                  className="form-control"
                  value={formData.cvv}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
