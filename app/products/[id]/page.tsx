import { Suspense } from "react";
import { notFound } from "next/navigation";

export default function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="w-screen p-10 h-screen">
     
      <Suspense fallback={<p>Loading...</p>}>
        <ProductInfo params={params} />
      </Suspense>
    </div>
  );
}

async function ProductInfo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (Number(id) > 10) notFound();

  const product = await fetch(`https://dummyjson.com/products/${id}`).then((res) => res.json());

  const heroImage = product.images[0] ?? product.thumbnail;
  const {height, width, depth } = product.dimensions ?? { height: 0, width: 0, depth: 0 };

   return (
    <article className="mx-auto max-w-5xl space-y-8 p-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          {heroImage && (
            <img
              src={heroImage}
              alt={product.title}
              className="aspect-square w-full rounded-xl border object-cover"
            />
          )}
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wide text-neutral-500">
            <span>{product.brand}</span>
            <span>·</span>
            <span>{product.category}</span>
            <span>·</span>
            <span>SKU: {product.sku}</span>
          </div>

          <h1 className="text-3xl font-semibold">{product.name}</h1>

          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-bold">
              ${product.price}
            </span>
            {product.discountPercentage > 0 && (
              <>
                <span className="text-sm text-neutral-400 line-through">
                  ${product.price}
                </span>
                <span className="rounded bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                  -{product.discountPercentage}%
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-neutral-600">
            Rating: {product.rating.toFixed(2)} / 5 ({product.reviews.length}{" "}
            reviews) · {product.availabilityStatus} ({product.stock} in stock)
          </p>

          <p className="leading-relaxed text-neutral-700">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag : string) => (
              <span
                key={tag}
                className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700"
              >
                #{tag}
              </span>
            ))}
          </div>

          <dl className="grid grid-cols-2 gap-3 rounded-xl border p-4 text-sm">
            <div>
              <dt className="text-neutral-500">Shipping</dt>
              <dd className="font-medium">{product.shippingInformation}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Warranty</dt>
              <dd className="font-medium">{product.warrantyInformation}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Return Policy</dt>
              <dd className="font-medium">{product.returnPolicy}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Min. Order Qty</dt>
              <dd className="font-medium">{product.minimumOrderQuantity}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Dimensions</dt>
              <dd className="font-medium">
                {width} × {height} × {depth}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-500">Weight</dt>
              <dd className="font-medium">{product.weight}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold">Customer Reviews</h2>
        {product.reviews.length === 0 ? (
          <p className="text-sm text-neutral-500">No reviews yet.</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-3">
            {product.reviews.map((review : any) => (
              <li
                key={`${review.reviewerEmail}-${review.date}-${review.rating}`}
                className="rounded-xl border p-4 space-y-2"
              >
                <div className="flex items-center justify-between text-sm font-medium">
                  <span>{review.reviewerName}</span>
                  <span>{review.rating} / 5</span>
                </div>
                <p className="text-sm text-neutral-700">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <p className="text-xs text-neutral-400">
                  {new Date(review.date).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
