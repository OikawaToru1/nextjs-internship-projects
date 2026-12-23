// app/products/page.tsx
import { Suspense } from "react";
import  SearchableList  from "@/app/products/SearchableList";

export default function Products() {
  return (
    <div className="w-screen p-10 h-screen">
      <Suspense fallback={<p className="text-center m-8">Loading products...</p>}>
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
