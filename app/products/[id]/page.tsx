import Navbar from "../../../components/Navbar";
import AddToCart from "../../../components/AddToCart";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

async function getProduct(
  id: string
): Promise<Product> {
  const res = await fetch(
    `https://fakestoreapi.com/products/${id}`
  );

  return res.json();
}

export default async function ProductDetail({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProduct(params.id);

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-5">
            <div className="card p-4 shadow">
              <img
                src={product.image}
                alt={product.title}
                width="100%"
                height="400"
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>

          <div className="col-md-7">
            <h2>{product.title}</h2>

            <h3 className="text-success mt-3">
              ${product.price}
            </h3>

            <p className="mt-4">
              {product.description}
            </p>

            <p>
              <strong>Category:</strong>{" "}
              {product.category}
            </p>

            <div className="mt-4">
              <AddToCart product={product} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}