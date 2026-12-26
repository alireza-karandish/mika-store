import Link from "next/link";
import ProductCard from "@/features/products/components/ProductCard";
import { notFound } from "next/navigation";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
export const instant = false;
async function SubCategoryPage({
  params,
}: {
  params: Promise<{ id: string; subId: string }>;
}) {
  const { id, subId } = await params;

  const catRes = await fetch(`http://localhost:8000/categories/${id}`, { // تغییر: پورت ۴۰۰۰ به ۸۰۰۰
    cache: "no-store",
  });
  if (!catRes.ok) notFound();
  const category: Category = await catRes.json();

  const prodRes = await fetch(
    `http://localhost:8000/products?categoryId=${id}&subId=${subId}`,
    { cache: "no-store" }
  );
  const products: Product[] = await prodRes.json();
  
   const currentSub = category.subCategories.find((sub) => sub.id === subId); // تغییر

  return (
    <div className="mx-auto max-w-5xl px-4 py-8"> {/* تغییر */}
      <h1 className="mb-1 text-2xl font-bold text-stone-800">
        {currentSub?.title ?? category.title}
      </h1>
      <p className="mb-6 text-sm text-stone-400">
        {category.title} · {products.length.toLocaleString("fa-IR")} کالا
      </p>

      {/* تغییر: دکمه‌های زیردسته؛ فعلی پررنگ است */}
      <ul className="mb-8 flex flex-wrap gap-3">
        {category.subCategories.map((sub) => (
          <li key={sub.id}>
            <Link
              href={`/store/${id}/${sub.id}`}
              className={`block rounded-full border px-6 py-2 text-sm font-medium transition-colors ${
                sub.id === subId
                  ? "border-[#795d43] bg-[#795d43] text-white"
                  : "border-[#eeeae5] bg-white text-stone-600 hover:border-[#b69a7c]"
              }`}
            >
              {sub.title}
            </Link>
          </li>
        ))}
      </ul>

      {products.length === 0 ? (
        <p className="py-16 text-center text-stone-500">هنوز محصولی در این دسته نیست.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              href={`/store/${id}/${subId}/${product.id}`}
              title={product.title}
              description={product.description}
              price={product.price}
              discount={product.discount} // تغییر
              image={product.image} // تغییر
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SubCategoryPage;