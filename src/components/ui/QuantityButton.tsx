"use client";

import Link from "next/link";
import { useCartContext } from "@/hook/CartContextHook";

function QuantityButton({ id }: { id: string }) {
  const { getProductQty, handleIncreaseItem, handleDecreaseProductQty } =
    useCartContext();

  const productId = parseInt(id);
  const qty = getProductQty(productId);

  // تغییر: هنوز اضافه نشده
  if (qty === 0) {
    return (
      <button
        onClick={() => handleIncreaseItem(productId)}
        className="h-12 w-full rounded-xl bg-[#795d43] font-bold text-white transition-colors hover:bg-[#a47b58]"
      >
        افزودن به سبد خرید
      </button>
    );
  }

  // تغییر: بعد از اضافه شدن
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex h-12 items-center rounded-xl border border-[#b69a7c] bg-white">
        <button
          onClick={() => handleIncreaseItem(productId)}
          aria-label="زیاد کردن"
          className="h-full w-12 text-xl text-[#795d43]"
        >
          +
        </button>
        <span className="w-8 text-center font-bold">
          {qty.toLocaleString("fa-IR")}
        </span>
        <button
          onClick={() => handleDecreaseProductQty(productId)}
          aria-label="کم کردن"
          className="h-full w-12 text-xl text-[#795d43]"
        >
          −
        </button>
      </div>

      <Link href="/cart" className="text-sm font-medium text-[#795d43] underline">
        مشاهده‌ی سبد خرید
      </Link>
    </div>
  );
}

export default QuantityButton;