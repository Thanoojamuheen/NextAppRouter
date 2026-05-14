"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import { useCart } from "../../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h1 className="mb-4">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="card p-4">
            <h4>No products added</h4>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                className="card p-3 mb-3"
              >
                <div className="row align-items-center">
                  <div className="col-md-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      width="100"
                      height="100"
                      style={{
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  <div className="col-md-5">
                    <h5>{item.title}</h5>
                  </div>

                  <div className="col-md-2">
                    <h5>${item.price}</h5>
                  </div>

                  <div className="col-md-3">
                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="text-end mt-4">
              <h3>
                Total: ${total.toFixed(2)}
              </h3>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}