import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../cart/CartContext";

export default function ProductCard({
  product,
  buttonClassName = "bg-emerald-600 hover:bg-emerald-700",
}) {
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleOpenDetail = () => {
    navigate(`/products/${product.id}`);
  };

  const handleAdd = (e) => {
    // Prevents clicking "Add to Cart" from also navigating to ProductDetailPage
    e.stopPropagation();
    if (!product.inStock) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      onClick={handleOpenDetail}
      className="cursor-pointer border border-gray-200 rounded-xl overflow-hidden flex flex-col justify-between bg-white shadow-sm transition hover:border-emerald-500"
    >
      <div>
        <div className="relative">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-56 object-cover"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-gray-900/80 text-white text-xs px-2.5 py-1 rounded">
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-4">
          <p className="text-xs text-gray-500">
            {product.category} • ★ {product.rating}
          </p>
          <h2 className="text-lg font-bold text-gray-900 mt-1">{product.title}</h2>
        </div>
      </div>

      <div className="p-4 pt-0 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm line-through text-gray-400">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}