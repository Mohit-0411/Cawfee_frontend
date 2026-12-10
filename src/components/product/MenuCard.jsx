import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../product/ProductCard";
import { SelectFilter } from "../UI/SelectFilter";
import { LayoutGrid, Tags, BadgeAlert } from "lucide-react";

const BADGES = ["All", ...new Set(products.map((p) => p.badge).filter(Boolean))];
const CATEGORIES = ["All", ...new Set(products.map((p) => p.category).filter(Boolean))];

const PRICE_RULES = {
  "All": () => true,
  "Under $4": (price) => price < 4,
  "$4 - $5": (price) => price >= 4 && price <= 5,
  "Over $5": (price) => price > 5,
};

export function MenuCard() {
  const [filters, setFilters] = useState({
    badge: "All",
    category: "All",
    price: "All",
  });

  const updateFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const visibleItems = products.filter(
    (p) =>
      (filters.badge === "All" || p.badge === filters.badge) &&
      (filters.category === "All" || p.category === filters.category) &&
      PRICE_RULES[filters.price](p.price)
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-semibold uppercase">Our Menu</h1>

        <div className="flex flex-wrap items-center gap-4 bg-stone-50 p-3 rounded-2xl">
          <div className="font-bold mr-2 flex flex-col">
            <span>Sort Products</span>
            <span className="text-xs font-light">Get Better Selection</span>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-800 flex items-center gap-1 capitalize">
              <LayoutGrid size={12} />
              <span>Category</span>
            </label>
            <SelectFilter
              label="Category"
              value={filters.category}
              onChange={(val) => updateFilter("category", val)}
              options={CATEGORIES}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-800 flex items-center gap-1 capitalize">
              <Tags size={12} />
              <span>Price</span>
            </label>
            <SelectFilter
              label="Price"
              value={filters.price}
              onChange={(val) => updateFilter("price", val)}
              options={Object.keys(PRICE_RULES)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-800 flex items-center gap-1 capitalize">
              <BadgeAlert size={12} />
              <span>Badge</span>
            </label>
            <SelectFilter
              label="Badge"
              value={filters.badge}
              onChange={(val) => updateFilter("badge", val)}
              options={BADGES}
            />
          </div>
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <p className="text-gray-500 py-8 text-center">
          No items match your selected filters.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}