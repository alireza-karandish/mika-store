import ProductCard from "@/features/products/components/ProductCard";
import type { Product } from "@/types/product";

export const instant = false;


const normalize = (text: string) => text.replace(/ي/g, "ی").replace(/ك/g, "ک");

async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  const res = await fetch("http://localhost:8000/products", { cache: "no-store" });
  const products: Product[] = await res.json();

  const results = products.filter((p) =>
    normalize(p.title).includes(normalize(q.trim())),
  );

  return (
    <div dir="rtl" className="p-4">
      <h1 className="mb-6 text-xl font-bold">نتایج جستجو برای «{q}»</h1>

      {results.length === 0 ? (
        <p>محصولی پیدا نشد.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {results.map((p) => (
            <ProductCard
              key={p.id}
              href={`/store/${p.categoryId}/${p.subId}/${p.id}`}
              title={p.title}
              description={p.description}
              price={p.price}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchPage;