export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 p-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h4>ShopEasy</h4>

            <p>
              Your favorite online shopping store
              inspired by Amazon and Flipkart.
            </p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>

            <ul className="list-unstyled">
              <li>Home</li>
              <li>Products</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5>Contact</h5>

            <p>Email: support@shopeasy.com</p>

            <p>Phone: +91 9876543210</p>
          </div>
        </div>

        <hr />

        <p className="text-center">
          © 2026 ShopEasy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}