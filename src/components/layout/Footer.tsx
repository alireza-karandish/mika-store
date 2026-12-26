import Link from "next/link";

const columns = [
  {
    title: "دسترسی سریع",
    links: [
      { title: "خانه", href: "/" },
      { title: "فروشگاه", href: "/store" },
      { title: "سبد خرید", href: "/cart" },
      { title: "ورود | ثبت نام", href: "/login" },
    ],
  },
  {
    title: "دسته‌بندی‌ها",
    links: [
      { title: "آرایشی", href: "/store/makeup" },
      { title: "مراقبت از پوست", href: "/store/skincare" },
      { title: "بهداشت شخصی", href: "/store/personal" },
    ],
  },
];

const features = ["ضمانت اصالت کالا", "ارسال به سراسر کشور", "پشتیبانی پاسخگو"];

function Footer() {
  return (
    <footer dir="rtl" className="mt-12 bg-[#292524] text-stone-300">
      {/* ویژگی‌ها */}
      <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-12 gap-y-3 border-b border-white/10 px-4 py-6 text-sm">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <span className="text-[#b69a7c]">✦</span>
            {feature}
          </li>
        ))}
      </ul>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* معرفی */}
        <div className="lg:col-span-2">
          <h2 className="mb-3 text-2xl font-bold text-[#b69a7c]">گلستان</h2>
          <p className="max-w-sm text-sm leading-7 text-stone-400">
            فروشگاه لوازم آرایشی، مراقبت از پوست و بهداشت شخصی. زیبایی و مراقبت
            روزانه، در یک جا.
          </p>
        </div>

        {/* ستون‌های لینک */}
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="mb-4 font-bold text-white">{column.title}</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-[#b69a7c]">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <p className="border-t border-white/10 py-4 text-center text-xs text-stone-500">
        © ۱۴۰۵ فروشگاه گلستان. همه‌ی حقوق محفوظ است.
      </p>
    </footer>
  );
}

export default Footer;