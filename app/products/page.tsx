// app/products/page.tsx
import { Suspense } from "react";
import  SearchableList  from "@/app/products/SearchableList";

export default function Products() {
  return (
    <div>
      <h1>Products</h1>
      <Suspense fallback={<p>Loading products...</p>}>
        <ProductList />
      </Suspense>
    </div>
  );
}

async function ProductList() {
  const data = await (
    await fetch("https://dummyjson.com/products?limit=10")
  ).json();
  return <SearchableList products={data.products} />;
}
