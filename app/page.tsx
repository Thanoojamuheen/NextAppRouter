import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}

      <div className="bg-primary text-white p-5">
        <div className="container">
          <h1 className="display-4 fw-bold">
            Welcome to ShopEasy
          </h1>

          <p className="lead">
            Best deals on electronics, fashion,
            shoes and accessories.
          </p>

          <button className="btn btn-light btn-lg mt-3">
            Shop Now
          </button>
        </div>
      </div>

      {/* FEATURED PRODUCTS */}

      <div className="container mt-5">
        <h2 className="mb-4 text-center">
          Featured Products
        </h2>

        <div className="row">
          {/* PRODUCT 1 */}

          <div className="col-md-3 mb-4">
            <div className="card h-100 shadow">
              <img
                src="https://i.imgur.com/QkIa5tT.jpeg"
                className="card-img-top"
                height="250"
                style={{ objectFit: "cover" }}
                alt="Headphone"
              />

              <div className="card-body text-center">
                <h5>Headphones</h5>

                <p className="text-success fw-bold">
                  $120
                </p>

                <button className="btn btn-dark">
                  Add To Cart
                </button>
              </div>
            </div>
          </div>

          {/* PRODUCT 2 */}

          <div className="col-md-3 mb-4">
            <div className="card h-100 shadow">
              <img
                src="https://i.imgur.com/xSIK4M8.jpeg"
                className="card-img-top"
                height="250"
                style={{ objectFit: "cover" }}
                alt="Shoes"
              />

              <div className="card-body text-center">
                <h5>Shoes</h5>

                <p className="text-success fw-bold">
                  $80
                </p>

                <button className="btn btn-dark">
                  Add To Cart
                </button>
              </div>
            </div>
          </div>

          {/* PRODUCT 3 */}

          <div className="col-md-3 mb-4">
            <div className="card h-100 shadow">
              <img
                src="https://i.imgur.com/keVCVIa.jpeg"
                className="card-img-top"
                height="250"
                style={{ objectFit: "cover" }}
                alt="Watch"
              />

              <div className="card-body text-center">
                <h5>Smart Watch</h5>

                <p className="text-success fw-bold">
                  $150
                </p>

                <button className="btn btn-dark">
                  Add To Cart
                </button>
              </div>
            </div>
          </div>

          {/* PRODUCT 4 */}

          <div className="col-md-3 mb-4">
            <div className="card h-100 shadow">
              <img
                src="https://i.imgur.com/KeqG6r4.jpeg"
                className="card-img-top"
                height="250"
                style={{ objectFit: "cover" }}
                alt="Laptop"
              />

              <div className="card-body text-center">
                <h5>Laptop</h5>

                <p className="text-success fw-bold">
                  $999
                </p>

                <button className="btn btn-dark">
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* OFFER SECTION */}

      <div className="container mt-5">
        <div className="bg-warning p-5 rounded text-center">
          <h2>Big Summer Sale</h2>

          <p>
            Up to 50% OFF on selected products
          </p>

          <button className="btn btn-dark">
            Explore Deals
          </button>
        </div>
      </div>

      {/* FOOTER */}

      <Footer />
    </>
  );
}