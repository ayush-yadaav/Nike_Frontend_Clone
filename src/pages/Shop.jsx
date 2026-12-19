import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import "./Shop.css";

const API_URL = "https://ayugear.onrender.com";

const categories = [
  { label: "New & Featured", slug: "featured", endpoint: "/api/products" },
  { label: "Men", slug: "men", endpoint: "/api/men" },
  { label: "Women", slug: "women", endpoint: "/api/women" },
  { label: "Kids", slug: "kids", endpoint: "/api/top" },
  { label: "Jordan", slug: "jordan", endpoint: "/api/men/shoes" }
];

function getProductList(response) {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.products)) {
    return response.products;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  return [];
}

function Shop() {
  const { category } = useParams();
  const navigate = useNavigate();

  const selectedCategory =
    categories.find((item) => item.slug === category) || categories[0];

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_URL}${selectedCategory.endpoint}`);

        if (!response.ok) {
          throw new Error("Unable to fetch products.");
        }

        const result = await response.json();

        if (isActive) {
          setProducts(getProductList(result));
        }
      } catch (fetchError) {
        if (isActive) {
          setError(fetchError.message);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isActive = false;
    };
  }, [selectedCategory.endpoint]);

  return (
    <main className="shop-page">
      <aside className="category-sidebar">
        <h2>Categories</h2>

        {categories.map((item) => (
          <NavLink
            key={item.slug}
            to={`/shop/${item.slug}`}
            className={({ isActive }) => (isActive ? "category-active" : "")}
          >
            {item.label}
            <ArrowRight size={14} />
          </NavLink>
        ))}
      </aside>

      <section className="shop-main">
        <div className="shop-heading">
          <div>
            <p className="shop-eyebrow">NIKE COLLECTION</p>
            <h1>{selectedCategory.label}</h1>
            <p className="shop-count">
              {loading ? "Loading products..." : `${products.length} products`}
            </p>
          </div>

          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={17} />
            Home
          </button>
        </div>

        {loading && <p className="shop-message">Loading products...</p>}

        {!loading && error && (
          <div className="shop-message">
            <p>{error}</p>
            <button type="button" onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="shop-message">No products found in this category.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="products-grid">
            {products.map((product, index) => (
              <ProductCard
                key={product.id ?? product._id ?? index}
                product={product}
                category={selectedCategory.slug}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Shop;