"use client"; // چون useState دارد

import { useState } from "react";
import Link from "next/link";

type Category = {
  id: string;
  title: string;
  href: string;
};

// فعلاً داده‌ی نمونه
const categories: Category[] = [
  { id: "1", title: "آرایشی", href: "" },
  { id: "2", title: "مراقبت پوست", href: "" },
  { id: "3", title: "عطر و اسپری", href: "" },
];

function CategoryMenu() {
  const [open, setOpen] = useState(false); // false یعنی پنل بسته است

  return (
    <div className="relative"> {/* پنل نسبت به همین div جای‌گذاری می‌شود */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 font-bold"
      >
        <span>☰</span>
        دسته‌بندی کالاها
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-lg bg-white p-4 shadow-lg">
          <ul>
            {categories.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)} // با کلیک، پنل بسته شود
                  className="block py-2 hover:text-rose-800"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CategoryMenu;