import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./ProductCard.css";

function ProductCard({ product, category }) {
  const productId = product.id ?? product._id ?? product.sku ?? product.name ?? product.title;
  const productName = product.name || product.title || "Nike Product";
  const productImage =
    product.image || product.images?.[0] || product.thumbnail || "";

  const price = product.salePrice ?? product.price ?? "—";

  return (
    <Link
      className="product-card"
      to={`/product/${category}/${encodeURIComponent(productId)}`}
      state={{ product }}
    >
      <div className="product-card-image">
        {productImage ? (
          <img src={productImage} alt={productName} loading="lazy" />
        ) : (
          <div className="image-placeholder">Nike</div>
        )}

        <span className="product-card-action">
          View details <ArrowRight size={15} />
        </span>
      </div>

      <div className="product-card-info">
        <p className="product-category">{product.category || category}</p>
        <h3>{productName}</h3>
        <p className="product-price">₹{price}</p>
      </div>
    </Link>
  );
}

export default ProductCard;