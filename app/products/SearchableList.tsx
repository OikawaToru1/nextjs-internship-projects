"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import Link  from "next/link";

export default function SearchableList({ products }: { products: any[] }) {
  

  const [productsList, setProductsList] = useState(products);

  return (
    <div className="w-full p-4">
      <h1 className="text-lg font-bold text-center m-6">Products Page</h1>

      <div className="flex flex-wrap justify-center">
        {productsList.map((product) => (
          <Link href={`/products/${product.id}`} key={product.id}>
            <ProductCard key={product.id} product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
}
