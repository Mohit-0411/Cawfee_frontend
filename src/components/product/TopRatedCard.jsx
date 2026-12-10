import { products } from "../data/products";
import ProductCard from "../product/ProductCard";

const TopRatedCard = () => {
  const bestSellers = products.filter(
    (product) => product.badge === "Top Rated"
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl uppercase  font-semibold text-gray-700 mb-6">
        Top Rated 
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestSellers.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            buttonClassName="bg-stone-400 font-medium hover:bg-stone-500"
          />
        ))}
      </div>
    </div>
  );
};

export default TopRatedCard;