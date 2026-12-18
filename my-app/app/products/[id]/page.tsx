import { Suspense } from "react";

export default function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      <h1>Product Details Page</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <ProductInfo params={params} />
      </Suspense>
    </div>
  );
}

async function ProductInfo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <p>This is the details page for product with ID: {id}</p>;
}
