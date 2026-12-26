"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Category } from "@/types/category";

function CategoryMenu({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(categories[0]?.id); // اولین دسته پیش‌فرض فعال
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null); // نگه داشتن تایمر

  const active = categories.find((c) => c.id === activeId);

  // باز کردن منو و لغو تایمر بسته شدن
  function openMenu() {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  }

  // بستن منو با تأخیر ۲۰۰ میلی‌ثانیه
  function closeMenu() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 200);
  }

  // بستن با کلید Esc و پاک‌سازی تایمر
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={openMenu} // با رفتن موس باز شود
      onMouseLeave={closeMenu} // با خروج موس، بعد از تأخیر بسته شود
    >
      {/* لایه‌ی تیره پشت پنل (pointer-events-none تا موس را خارج حساب نکند) */}
      {open && (
        <div className="pointer-events-none fixed inset-0 top-32 z-40 bg-black/30" />
      )}

      {/* دکمه: کلیک برای موبایل */}
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`relative z-50 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
          open
            ? "bg-[#f1ebe4] text-[#795d43]"
            : "text-stone-700 hover:bg-[#f1ebe4] hover:text-[#795d43]"
        }`}
      >
        <span className="text-lg leading-none">☰</span>
        دسته‌بندی کالاها
      </button>

      {open && (
        // pt-3: شکاف بین دکمه و پنل، بخشی از همین div است تا منو نپرد
        <div className="absolute right-0 top-full z-50 w-[min(720px,92vw)] pt-3">
          <div className="flex overflow-hidden rounded-2xl border border-[#eeeae5] bg-white shadow-xl">
            {/* راست: دسته‌های اصلی */}
            <ul className="w-56 shrink-0 border-l border-[#eeeae5] bg-[#faf9f7] py-3">
              {categories.map((c) => {
                const isActive = c.id === activeId;
                return (
                  <li key={c.id}>
                    <Link
                      href={`/store/${c.id}`}
                      onMouseEnter={() => setActiveId(c.id)} // با رفتن موس، دسته‌ی فعال عوض شود
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between border-e-4 px-5 py-3 text-sm transition-all ${
                        isActive
                          ? "border-[#b69a7c] bg-white font-bold text-[#795d43]"
                          : "border-transparent text-stone-600 hover:bg-white/60"
                      }`}
                    >
                      {c.title}
                      <span className={`text-xs ${isActive ? "opacity-100" : "opacity-0"}`}>
                        ‹
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* چپ: زیردسته‌های دسته‌ی فعال */}
            <div className="flex-1 p-6">
              {active && (
                <>
                  <div className="mb-5 flex items-center justify-between border-b border-[#eeeae5] pb-4">
                    <h3 className="text-lg font-bold text-stone-800">
                      {active.title}
                    </h3>
                    <Link
                      href={`/store/${active.id}`}
                      onClick={() => setOpen(false)}
                      className="text-xs font-medium text-[#795d43] transition-colors hover:text-[#a47b58]"
                    >
                      مشاهده همه ‹
                    </Link>
                  </div>

                  <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
                    {active.subCategories.map((sub) => (
                      <li key={sub.id}>
                        <Link
                          href={`/store/${active.id}/${sub.id}`}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2.5 text-sm text-stone-600 transition-colors hover:bg-[#f1ebe4] hover:text-[#795d43]"
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryMenu;
