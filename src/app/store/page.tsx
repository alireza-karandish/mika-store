
import Link from "next/link";
import type { Category } from "@/types/category";
// داده‌ی موقت: بعداً با JSON عوض می‌شود

export const instant = false;
async function ProductPage() {
  const res = await fetch("http://localhost:8000/categories", {
    cache: "no-store",
  });
    const categories: Category[] = await res.json();
  return (
    <div dir="rtl" className="min-h-screen bg-[#faf9f7] px-4 py-10 sm:px-8">

      <div className="mx-auto flex max-w-6xl flex-col gap-6">

        {categories.map((category) => (
          <section
            key={category.id}
            className="rounded-2xl border border-[#eeeae5] bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-7"
          >

            {/* عنوان دسته‌بندی */}
            <div className="mb-6 flex items-center justify-between">

              <Link
              href={`/store/${category.id}`}
                className="text-lg font-bold text-[#292524] transition-colors hover:text-[#a47b58] sm:text-xl"
              >
                {category.title}
              </Link>

              <span className="text-xs text-[#a8a29e]">
                مشاهده همه
              </span>

            </div>

            {/* اسکرول افقی زیرمجموعه‌ها */}
            <ul className="flex flex-nowrap gap-5 overflow-x-auto pb-3">

              {category.subCategories.map((sub) => (
                <li key={sub.id} className="shrink-0">

                  <Link
                    href={`/store/${category.id}/${sub.id}`}
                    className="group flex h-24 w-24 items-center justify-center rounded-full border border-[#eeeae5] bg-[#faf9f7] text-sm font-medium text-[#57534e] transition-all duration-300 hover:border-[#b69a7c] hover:bg-[#f1ebe4] hover:text-[#795d43] hover:shadow-md sm:h-28 sm:w-28"
                  >
                    {sub.title}
                  </Link>

                </li>
              ))}

            </ul>

          </section>
        ))}

      </div>
    </div>
  );
}

export default ProductPage;
