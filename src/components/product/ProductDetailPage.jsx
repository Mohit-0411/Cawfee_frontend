import { useState , useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../cart/CartContext";
import Button from "../UI/Button";
import ImageMap from "../UI/ImageMap";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(()=>{
    window.scrollTo({top:0, left:0, behavior:"instant"})  //to make the page load on top when opening 
  },[id])

  const product = products.filter((item) => item.id === id)[0];

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold">Product Not Found</h1>
        <Button
          type="button"
          onClick={() => navigate("/products")}
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white"
        >
          Back to Menu
        </Button>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <Button
        type="button"
        onClick={() => navigate(-1)}
        className=" font-semibold text-emerald-700 hover:underline"
      >
        &larr; Back
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <ImageMap product={product} />

        <div className="space-y-4">
          <p className="text-xs uppercase text-stone-500">
            {product.brand} • {product.category}
          </p>
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
          <p className="text-sm text-gray-600">
            ★ {product.rating} ({product.reviewCount} reviews) •{" "}
        
          </p>

          <div className="flex items-center gap-3 text-xl font-bold">
            <span>${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm line-through text-gray-400">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-gray-700">{product.description}</p>

          <Button
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            className="px-6 py-2.5 rounded-lg bg-amber-800  duration-1000  active:scale-80 text-white font-medium hover:bg-amber-950 disabled:bg-gray-400 "
          >
            {!product.inStock ? "Out of Stock" : "Add to Cart "}
          </Button>
        </div>
      </div>
    </div>
  );
}