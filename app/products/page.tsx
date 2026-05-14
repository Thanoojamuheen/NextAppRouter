import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import AddToCart from "../../components/AddToCart";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch(
    "https://dummyjson.com/products",
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  return data.products;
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
              <div className="card shadow h-100">
                <div className="p-3 text-center">
                  <Link
                    href={`/products/${product.id}`}
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      height="220"
                      width="100%"
                      style={{
                        objectFit: "contain",
                      }}
                    />
                  </Link>
                </div>

                <div className="card-body text-center d-flex flex-column">
                  <h6
                    style={{
                      minHeight: "60px",
                    }}
                  >
                    {product.title}
                  </h6>

                  <h5 className="text-success">
                    ${product.price}
                  </h5>

                  <div className="mt-auto">
                    <AddToCart
                      product={{
                        id: product.id,
                        title: product.title,
                        price: product.price,
                        image: product.thumbnail,
                      }}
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