"use client"; // تغییر: چون useState و useEffect دارد

import { useEffect, useState } from "react"; // تغییر
import Image from "next/image"; // تغییر: به‌جای <img>
import type { Banner } from "@/constants/banners";
import Link from "next/link";

type CarouselProps = {
  slides: Banner[]; // تغییر: داده از بیرون می‌آید
};

function Carousel({ slides }: CarouselProps) {
  const [current, setCurrent] = useState(0); // تغییر: به‌جای slideIndex

  // تغییر: به‌جای plusSlides
  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // تغییر: اسلاید خودکار (کد دوم) هر ۳ ثانیه
  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer); // پاک‌سازی تایمر
  }, [slides.length]);

  return (
    <div className="relative mx-auto aspect-[16/6] w-full max-w-6xl overflow-hidden rounded-lg"> {/* slideshow-container */}
      {slides.map((slide, index) => (
       <div
  key={slide.id}
  className={`absolute inset-0 transition-opacity duration-1000 ${
    index === current
      ? "opacity-100"
      : "pointer-events-none opacity-0" // تغییر: اسلاید نامرئی کلیک نگیرد
  }`}
>
          <div className="absolute start-0 top-0 z-10 px-3 py-2 text-xs text-gray-100"> {/* numbertext */}
            {index + 1} / {slides.length}
          </div>
            <Link href={slide.href}>
          <Image
            src={slide.src}
            alt={slide.caption}
            fill
            className="object-cover"
          />
          </Link>

          <div className="absolute inset-x-0 bottom-2 z-10 px-3 py-2 text-center text-sm text-gray-100"> {/* text */}
            {slide.caption}
          </div>
        </div>
      ))}

      {/* دکمه‌های قبلی و بعدی */}
      {/* تغییر: در RTL فلش‌ها جابه‌جا نمی‌شوند چون left/right فیزیکی‌اند */}
      <button
        onClick={prev}
        aria-label="قبلی"
        className="absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-e px-4 py-4 text-lg font-bold text-white hover:bg-black/80"
      >
        &#10094;
      </button>
      <button
        onClick={next}
        aria-label="بعدی"
        className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-s px-4 py-4 text-lg font-bold text-white hover:bg-black/80"
      >
        &#10095;
      </button>

      {/* نقطه‌ها (dots) */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center gap-1 pb-1">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrent(index)} // تغییر: به‌جای currentSlide
            aria-label={`اسلاید ${index + 1}`}
            className={`h-3 w-3 rounded-full transition-colors duration-500 hover:bg-gray-500 ${
              index === current ? "bg-gray-500" : "bg-gray-300"
            }`} // تغییر: به‌جای کلاس active
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;