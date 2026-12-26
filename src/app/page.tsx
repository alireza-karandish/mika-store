import Link from "next/link"; // تغییر
import Carousel from "@/components/ui/Carousel";
import { BANNERS } from "@/constants/banners";
import type { Category } from "@/types/category"; // تغییر

export const instant = false; // تغییر

export default async function Home() {
  // تغییر: گرفتن دسته‌بندی‌ها از سرور
  const res = await fetch("http://localhost:8000/categories", {
    cache: "no-store",
  });
  const categories: Category[] = await res.json();

  return (
    <div>
      <div className="mt-8">
        <Carousel slides={BANNERS} />
      </div>

      {/* تغییر: دسته‌بندی‌ها به‌جای جعبه‌های شماره‌دار */}
      <section className="my-10">
       

        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <Link href={`/store/${category.id}`}  key={category.id} >
            <div
             
              className="rounded-2xl border border-[#eeeae5] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#b69a7c] hover:shadow-md"
            >
              <p
                
                className="text-lg font-bold text-[#795d43] hover:text-[#a47b58]"
              >
                {category.title}
              </p>

         
            </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
