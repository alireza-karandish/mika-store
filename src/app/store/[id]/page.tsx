import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/features/products/components/ProductCard"; // تغییر
import type { Category } from "@/types/category";
import type { Product } from "@/types/product"; // تغییر

export const instant = false;

async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; // مقدار id از آدرس

  const res = await fetch(`http://localhost:8000/categories/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) notFound(); // دسته‌ی ناموجود ← ۴۰۴

  const category: Category = await res.json();

  // تغییر: محصولات همین دسته
  const prodRes = await fetch(`http://localhost:8000/products?categoryId=${id}`, {
    cache: "no-store",
  });
  const products: Product[] = await prodRes.json();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8"> {/* تغییر */}
      <h1 className="mb-1 text-2xl font-bold text-stone-800">{category.title}</h1>
      <p className="mb-6 text-sm text-stone-400">
        {products.length.toLocaleString("fa-IR")} کالا
      </p>

      {/* تغییر: دکمه‌های زیردسته */}
      <ul className="mb-8 flex flex-wrap gap-3">
        {category.subCategories.map((sub) => (
          <li key={sub.id}>
            <Link
              href={`/store/${category.id}/${sub.id}`}
              className="block rounded-full border border-[#eeeae5] bg-white px-6 py-2 text-sm font-medium text-stone-600 transition-colors hover:border-[#795d43] hover:bg-[#795d43] hover:text-white"
            >
              {sub.title}
            </Link>
          </li>
        ))}
      </ul>

      {/* تغییر: شبکه‌ی محصولات */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            href={`/store/${id}/${product.subId}/${product.id}`}
            title={product.title}
            description={product.description}
            price={product.price}
            discount={product.discount}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;