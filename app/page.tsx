import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="bg-primary text-white py-5">
        <div className="container">
          <h1 className="display-3 fw-bold">
            Welcome To ShopEasy
          </h1>

          <p className="lead mt-3">
            Best ecommerce shopping website
          </p>

          <button className="btn btn-light btn-lg mt-3">
            Shop Now
          </button>
        </div>
      </div>

      <div className="container py-5">
        <h2 className="text-center mb-5">
          Featured Products
        </h2>
      </div>

      <Footer />
    </>
  );
}