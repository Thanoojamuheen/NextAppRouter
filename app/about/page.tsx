import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h1>About Us</h1>

        <p className="mt-4">
          ShopEasy is an ecommerce platform inspired
          by Amazon and Flipkart.
        </p>
      </div>

      <Footer />
    </>
  );
}