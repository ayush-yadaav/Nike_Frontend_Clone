import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import "./ProductDetails.css";

const API_URL = "https://ayugear.onrender.com";

const categoryEndpoints = {
  featured: "/api/products",
  men: "/api/men",
  women: "/api/women",
  kids: "/api/top",
  jordan: "/api/men/shoes"
};

function getProductList(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.products)) return response.products;
  if (Array.isArray(response?.data)) return response.data;
  return [];
}

function ProductDetails() {
  const { category, id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(!location.state?.product);

  useEffect(() => {
    if (location.state?.product) {
      setProduct(location.state.product);
      setLoading(false);
      return;
    }

    let isActive = true;

    async function findProduct() {
      try {
        const endpoint = categoryEndpoints[category] || categoryEndpoints.featured;
        const response = await fetch(`${API_URL}${endpoint}`);

        if (!response.ok) {
          throw new Error("Unable to load product.");
        }

        const result = await response.json();
        const list = getProductList(result);
        const foundProduct = list.find((item) => {
          const itemId = item.id ?? item._id ?? item.sku ?? item.name ?? item.title;
          return String(itemId) === decodeURIComponent(id);
        });

        if (isActive) {
          setProduct(foundProduct || null);
        }
      } catch {
        if (isActive) {
          setProduct(null);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    findProduct();

    return () => {
      isActive = false;
    };
  }, [category, id, location.state]);

  if (loading) {
    return <main className="product-detail-page"><p>Loading product...</p></main>;
  }

  if (!product) {
    return (
      <main className="product-detail-page">
        <button className="detail-back-button" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back to products
        </button>
        <p className="detail-not-found">Sorry, this product could not be found.</p>
      </main>
    );
  }

  const name = product.name || product.title || "Nike Product";
  const image = product.image || product.images?.[0] || product.thumbnail || "";
  const price = product.salePrice ?? product.price ?? "—";
  const description =
    product.description ||
    product.desc ||
    "Designed for everyday comfort and performance. Step into your next move with Nike.";

  return (
    <main className="product-detail-page">
      <button className="detail-back-button" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} />
        Back to products
      </button>

      <div className="product-detail-layout">
        <div className="product-detail-image">
          {image ? <img src={image} alt={name} /> : <span>Nike</span>}
        </div>

        <section className="product-detail-info">
          <p className="detail-eyebrow">NIKE — JUST DO IT</p>
          <h1>{name}</h1>
          <p className="detail-category">{product.category || category}</p>
          <h2>₹{price}</h2>
          <p className="detail-description">{description}</p>

          <button
            type="button"
            className="add-to-bag-button"
            onClick={() => window.alert("This is a demo store.")}
          >
            Add to Bag
          </button>

          <p className="delivery-note">
            Free delivery and returns on eligible orders.
          </p>
        </section>
      </div>
    </main>
  );
}

export default ProductDetails;