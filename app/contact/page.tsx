import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h1>Contact Us</h1>

        <form className="mt-4">
          <input
            type="text"
            placeholder="Enter Name"
            className="form-control mb-3"
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="form-control mb-3"
          />

          <textarea
            className="form-control mb-3"
            rows={5}
            placeholder="Enter Message"
          ></textarea>

          <button className="btn btn-dark">
            Send Message
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}