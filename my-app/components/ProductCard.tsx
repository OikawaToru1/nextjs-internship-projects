export default function ProductCard({ product }: { product: any }) {
  return (
    <div className=" w-72 h-96 bg-white rounded-lg shadow-md p-4 m-4 flex flex-col justify-between">
      <h2 className="text-lg font-bold">{product.title}</h2>
      <p className="text-sm text-gray-600">{product.description}</p>
      <p className="text-lg font-bold">Price: ${product.price}</p>
    </div>
  );
}
