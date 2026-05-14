import Navbar from "../../components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h1>About Us</h1>

        <p className="mt-3">
          ShopEasy is an ecommerce platform inspired
          by Amazon and Flipkart.
        </p>

        <p>
          We provide electronics, fashion, shoes,
          accessories and much more.
        </p>
      </div>
    </>
  );
}