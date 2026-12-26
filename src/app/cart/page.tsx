
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";

import { useCartContext } from "@/hook/CartContextHook";
import { Product } from "@/types/product";

function CartPage() {
  const { cartItems, handleIncreaseItem, handleDecreaseProductQty,isLoaded } =
    useCartContext();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true); // تغییر

  // دریافت اطلاعات محصولات
  useEffect(() => {
    async function getProducts() {
      try {
        const result = await axios.get("http://localhost:8000/products"); // تغییر
        setProducts(result.data);
      } catch (error) {
        console.error("خطا در دریافت محصولات:", error);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []); // تغییر
console
  // محاسبه قیمت بعد از تخفیف
  const finalPrice = (price: number, discount: number) =>
    Math.round((price * (100 - discount)) / 100);

  // محصولات داخل سبد همراه با تعدادشان
  const items = products
    .map((product) => ({   
      ...product,
      qty:
        cartItems.find((item) => item.id === parseInt(product.id))?.qty || 0,
    }))
    .filter((item) => item.qty > 0); // تغییر

  // حذف کامل محصول از سبد
  const removeItem = (id: number, qty: number) => { // تغییر
    for (let i = 0; i < qty; i++) { // تغییر
      handleDecreaseProductQty(id); // تغییر
    } // تغییر
  }; // تغییر

  // جمع قیمت‌ها
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalPayable = items.reduce(
    (sum, item) => sum + finalPrice(item.price, item.discount) * item.qty,
    0
  );
  const totalDiscount = totalPrice - totalPayable;

  if (!isLoaded) {
    return <p dir="rtl" className="p-8 text-center">در حال بارگذاری...</p>;
  }
  if (cartItems.length === 0) {
    return (
      <div dir="rtl"> {/* تغییر */}
  <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
    <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full border border-[#eeeae5] bg-[#f1ebe4]"> {/* تغییر */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-14 w-14 text-[#a47b58]" // تغییر
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 7H6" />
      </svg>
    </div>

    <h2 className="mb-2 text-2xl font-bold text-stone-800"> {/* تغییر */}
      سبد خرید شما خالی است
    </h2>
    <p className="mb-8 max-w-sm text-stone-500"> {/* تغییر */}
      هنوز محصولی به سبد خرید اضافه نکرده‌اید. به فروشگاه برگردید و
      محصول مورد نظرتان را پیدا کنید.
    </p>

    <Link
      href="/store" // تغییر: متن دکمه می‌گوید فروشگاه
      className="rounded-xl bg-[#795d43] px-8 py-3 font-medium text-white shadow-sm transition hover:bg-[#a47b58] focus:outline-none focus:ring-2 focus:ring-[#b69a7c] focus:ring-offset-2" // تغییر
    >
      بازگشت به فروشگاه
    </Link>
  </div>
</div>
    );
  }

  if (loading) {
    return <p className="p-8 text-center">در حال دریافت محصولات...</p>;
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#faf9f7] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-2xl font-bold text-stone-800">سبد خرید</h1>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* لیست محصولات */}
          <ul className="flex flex-1 flex-col gap-4">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 rounded-2xl border bg-white p-4">
                {/* عکس محصول */}
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#f1ebe4]">
                  {item.image && (
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  {/* اسم و حذف */}
                  <div className="flex justify-between gap-2">
                    <Link
                      href={`/store/${item.categoryId}/${item.subId}/${item.id}`}
                      className="font-bold text-stone-800"
                    >
                      {item.title}
                    </Link>
                    <button
                      onClick={() => removeItem(parseInt(item.id), item.qty)} // تغییر
                      className="text-xs text-rose-600"
                    >
                      حذف
                    </button>
                  </div>

                  <div className="flex items-end justify-between">
                    {/* تعداد */}
                    <div className="flex items-center gap-3 rounded-lg border px-2 py-1">
                      <button
                        onClick={() => handleIncreaseItem(parseInt(item.id))}
                        className="h-7 w-7 text-lg"
                      >
                        +
                      </button>
                      <span className="w-5 text-center">
                        {item.qty.toLocaleString("fa-IR")}
                      </span>
                      <button
                        onClick={() => handleDecreaseProductQty(parseInt(item.id))}
                        className="h-7 w-7 text-lg"
                      >
                        -
                      </button>
                    </div>

                    {/* قیمت */}
                    <div className="text-left">
                      {item.discount > 0 && (
                        <p className="text-xs text-stone-400 line-through">
                          {(item.price * item.qty).toLocaleString("fa-IR")}
                        </p>
                      )}
                      <p className="font-bold text-[#795d43]">
                        {(finalPrice(item.price, item.discount) * item.qty).toLocaleString("fa-IR")}{" "}
                        <span className="text-xs">تومان</span>
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* خلاصه سفارش */}
          <aside className="rounded-2xl border bg-white p-5 lg:sticky lg:top-6 lg:w-80">
            <h2 className="mb-4 font-bold">خلاصه سفارش</h2>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between">
                <span>قیمت کالاها</span>
                <span>{totalPrice.toLocaleString("fa-IR")} تومان</span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex justify-between text-rose-700">
                  <span>تخفیف</span>
                  <span>{totalDiscount.toLocaleString("fa-IR")} تومان</span>
                </div>
              )}

              <hr />

              <div className="flex justify-between font-bold">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-[#795d43]">
                  {totalPayable.toLocaleString("fa-IR")} تومان
                </span>
              </div>
            </div>

            <button className="mt-5 w-full rounded-xl bg-[#795d43] py-3 text-sm font-bold text-white">
              ادامه خرید
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CartPage;