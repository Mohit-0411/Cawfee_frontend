import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../product/ProductCard";

export function MenuCard() {
  const [badge, setBadge] = useState("All");

  const badges = ["All", ...new Set(products.map((p) => p.badge).filter(Boolean))];
  const visibleItems =
    badge === "All" ? products : products.filter((p) => p.badge === badge);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-semibold uppercase">Our Menu</h1>

          <select
        aria-label="Filter by badge"
        value={badge}
        onChange={(e) => setBadge(e.target.value)}
        className="border rounded-lg px-2 py-1 text-sm font-semibold bg-white text-amber-800"
      >
        {badges.map((item) => (
          <option key={item} value={item} className="bg-white text-amber-800">
            {item}
          </option>
        ))}
      </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}