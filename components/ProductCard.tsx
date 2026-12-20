import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function ProductCard({ product }: { product: any }) {
  return (
    <div className=" w-72 h-96 bg-white rounded-lg shadow-md p-4 m-4 flex flex-col justify-around">
      <Card className="h-full ">
        <CardHeader className="text-center">
          <h2 className="text-lg font-semibold">{product.title}</h2>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-evenly  h-full ">
          <p className="text-gray-700 text-sm mb-2">{product.description}</p>
          <p className="text-gray-900 font-bold mt-auto">${product.price}</p>
        </CardContent>
      </Card>
    </div>
  );
}
