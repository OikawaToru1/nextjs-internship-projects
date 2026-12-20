"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function SearchableList({ products }: { products: any[] }) {
  console.log(products);

  const [productsList, setProductsList] = useState(products);

  return (
    <div>
      <h1 className="text-lg font-bold text-center mb-6">Products Page</h1>

      <p className="text-center mb-6">
        Below are the products available in the application.
      </p>

      <div className="flex flex-wrap justify-center">
        {productsList.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
