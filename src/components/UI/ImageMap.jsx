import { useState, useEffect } from "react";

const ImageMap = ({ product }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product]);
 
  return (
    <div className="space-y-3">
      <img
        src={product.images[activeIndex]}
        alt={product.title}
        className="w-full max-h-96 object-cover rounded-2xl border border-stone-200"
      />

      <div className="flex gap-3">
        {product.images.map((imgUrl, index) => (
          <card
            key={imgUrl}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
              activeIndex === index
                ? "border-amber-800"
                : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <img
              src={imgUrl}
              alt={`${product.title} view ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </card>
        ))}
      </div>
    </div>
  );
};

export default ImageMap;