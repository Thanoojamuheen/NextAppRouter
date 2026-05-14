import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import AddToCart from "../../components/AddToCart";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch(
    "https://fakestoreapi.com/products"
  );

  return res.json();
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h1 className="text-center mb-5">
          Our Products
        </h1>

        <div className="row">
          {products.map((product) => (
            <div
              className="col-md-3 mb-4"
              key={product.id}
            >
              <div
                className="card shadow h-100 d-flex flex-column"
                style={{
                  minHeight: "500px",
                }}
              >
                {/* IMAGE */}

                <div className="p-3 text-center">
                  <Link
                    href={`/products/${product.id}`}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      height="220"
                      width="100%"
                      style={{
                        objectFit: "contain",
                      }}
                    />
                  </Link>
                </div>

                {/* BODY */}

                <div className="card-body d-flex flex-column text-center">
                  <h6
                    style={{
                      minHeight: "60px",
                    }}
                  >
                    {product.title}
                  </h6>

                  <h5 className="text-success mt-2">
                    ${product.price}
                  </h5>

                  {/* BUTTON */}

                  <div className="mt-auto">
                    <AddToCart
                      product={product}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}