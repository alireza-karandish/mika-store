"use client";
import Link from "next/link";
import CategoryMenu from "./CategoryMenu";
import type { Category } from "@/types/category";
import { useCartContext } from "@/hook/CartContextHook";
import { usePathname, useRouter } from "next/navigation"; // تغییر: usePathname
import type { Product } from "@/types/product";
import { useEffect, useState } from "react";
import CartIcon from "@/components/ui/CartIcon";
import UserIcon from "@/components/ui/UserIcon"; // تغییر
type NavItem = {
  id: string;
  title: string;
  href: string;
};

// تغییر: بیرون از کامپوننت، چون هیچ‌وقت عوض نمی‌شود
const nav: NavItem[] = [
  { href: "/", title: "خانه", id: "1" },
  { href: "/store", title: "فروشگاه", id: "2" },
];

function Header() {
  const [categories, setCategories] = useState<Category[]>([]);
  const router = useRouter();
  const pathname = usePathname(); // تغییر: آدرس صفحه‌ی فعلی
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [products, setProducts] = useState<Product[]>([]);
  const { getProductsId } = useCartContext();

  const suggestions = query.trim()
    ? products.filter((p) => p.title.includes(query.trim())).slice(0, 5)
    : [];

  useEffect(() => {
    async function getCategories() {
      const res = await fetch("http://localhost:8000/categories", {
        cache: "no-store",
      });
      const data: Category[] = await res.json();
      setCategories(data);
    }
    getCategories();
  }, []);

  useEffect(() => {
    async function getProducts() {
      const res = await fetch("http://localhost:8000/products");
      const data: Product[] = await res.json();
      setProducts(data);
    }
    getProducts();
  }, []);

  // تغییر: آیا این لینک صفحه‌ی فعلی است؟
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // تغییر: کلاس‌های لینک؛ لینک فعال زیرش خط دارد
  const linkClass = (href: string) =>
    `border-b-2 pb-1 transition-colors hover:text-[#795d43] ${
      isActive(href)
        ? "border-[#795d43] font-bold text-[#795d43]"
        : "border-transparent text-stone-600"
    }`;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      const p = suggestions[activeIndex];
      router.push(`/store/${p.categoryId}/${p.subId}/${p.id}`);
      setQuery("");
      setActiveIndex(-1);
    }
  };

  return (
    <div dir="rtl" className="sticky top-0 z-40 bg-white shadow-sm">
      {" "}
      {/* تغییر: بالا می‌ماند */}
      <header>
        <div className="flex items-center gap-4 p-4">
          <Link href="/" className="text-xl font-bold text-[#795d43]">
            گلستان
          </Link>{" "}
          {/* تغییر */}
          <form onSubmit={handleSearch} className="relative flex-1">
            <input
              type="search"
              placeholder="جستجو کردن"
              aria-label="جستجو"
              value={query}
              className="w-full rounded-xl bg-[#f1ebe4] px-4 py-2 outline-none focus:ring-2 focus:ring-[#b69a7c]" // تغییر
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(-1);
              }}
              onKeyDown={handleKeyDown}
            />

            {suggestions.length > 0 && (
              <ul className="absolute top-full z-[60] mt-1 w-full rounded-lg border border-[#eeeae5] bg-white shadow-lg">
                {suggestions.map((p, index) => (
                  <li key={p.id}>
                    <Link
                      href={`/store/${p.categoryId}/${p.subId}/${p.id}`}
                      onClick={() => setQuery("")}
                      className={`block px-4 py-2 hover:bg-[#f1ebe4] ${
                        index === activeIndex ? "bg-[#f1ebe4]" : ""
                      }`} // تغییر: رنگ تم
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </form>
          <Link
            href="/cart"
            aria-label="سبد خرید"
            className="shrink-0 p-2 text-[#795d43]"
            
          >
            {" "}
            {/* تغییر */}
            <CartIcon count={getProductsId} /> {/* تغییر */}
          </Link>{" "}
          {/* تغییر */}
          <Link
            href="/login"
            aria-label="ورود یا ثبت نام"
            className="flex shrink-0 items-center gap-2 rounded-xl border border-[#b69a7c] px-4 py-2 text-sm font-medium text-[#795d43] transition-all duration-200 hover:border-[#795d43] hover:bg-[#795d43] hover:text-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#b69a7c] focus-visible:ring-offset-2" // تغییر
          >
            <UserIcon />
            <span className="hidden sm:inline">ورود | ثبت نام</span>
          </Link>
          {/* تغییر */}
        </div>

        <div className="flex items-center gap-4 px-4 pb-2">
          <CategoryMenu categories={categories} />
          <nav className="flex gap-6 py-2">
            {nav.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={linkClass(item.href)} // تغییر
                aria-current={isActive(item.href) ? "page" : undefined} // تغییر
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </div>
  );
}

export default Header;
