import Navbar from "../../components/Navbar";

export default function Contact() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">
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
            placeholder="Enter Message"
            className="form-control mb-3"
            rows={5}
          ></textarea>

          <button className="btn btn-dark">
            Send Message
          </button>
        </form>
      </div>
    </>
  );
}