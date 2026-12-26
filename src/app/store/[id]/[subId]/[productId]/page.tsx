import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link"; // تغییر
import ProductRating from "@/components/ui/ProductRating";
import QuantityButton from "@/components/ui/QuantityButton";
import type { Product } from "@/types/product";

export const instant = false;

async function ProductDetailPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  const res = await fetch(`http://localhost:8000/products/${productId}`, {
    cache: "no-store",
  });
  if (!res.ok) notFound();
  const product: Product = await res.json();

  const finalPrice = Math.round((product.price * (100 - product.discount)) / 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8"> {/* تغییر */}
      {/* تغییر: مسیر صفحه */}
      <nav className="mb-4 flex gap-2 text-sm text-stone-400">
        <Link href="/store" className="hover:text-[#795d43]">فروشگاه</Link>
        <span>/</span>
        <span className="text-stone-600">{product.title}</span>
      </nav>

      {/* تغییر: یک کارت برای همه چیز */}
      <div className="grid gap-8 rounded-3xl border border-[#eeeae5] bg-white p-5 shadow-sm md:grid-cols-[360px_1fr]">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#f1ebe4]">
          {product.image ? (
            <Image src={product.image} alt={product.title} fill sizes="360px" className="object-cover" />
          ) : (
            <span className="text-sm text-[#a47b58]">تصویر به‌زودی</span> // تغییر
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-stone-800">{product.title}</h1>
          <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
          <p className="leading-8 text-stone-500">{product.description}</p>

          {/* تغییر: قیمت و دکمه پایین کارت */}
          <div className="mt-auto rounded-2xl bg-[#faf9f7] p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-stone-500">قیمت</span>
              <div className="flex items-center gap-3">
                {product.discount > 0 && (
                  <>
                    <span className="rounded-full bg-rose-700 px-2 py-0.5 text-xs font-bold text-white">
                      {product.discount.toLocaleString("fa-IR")}٪
                    </span>
                    <span className="text-sm text-stone-400 line-through">
                      {product.price.toLocaleString("fa-IR")}
                    </span>
                  </>
                )}
                <span className="text-2xl font-bold text-[#795d43]">
                  {finalPrice.toLocaleString("fa-IR")}{" "}
                  <span className="text-xs">تومان</span>
                </span>
              </div>
            </div>

            <QuantityButton id={productId} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;