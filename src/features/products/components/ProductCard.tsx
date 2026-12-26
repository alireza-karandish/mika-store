import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  href: string;
  title: string;
  description: string;
  price: number;
  discount?: number;
  image?: string;
};

function ProductCard({ href, title, description, price, discount = 0, image }: ProductCardProps) {
  const finalPrice = Math.round((price * (100 - discount)) / 100);

  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-[#eeeae5] bg-white p-3 transition-all hover:-translate-y-1 hover:border-[#b69a7c] hover:shadow-md"
    >
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[#f1ebe4]">
        {image ? (
          <Image src={image} alt={title} fill sizes="(min-width: 768px) 250px, 50vw" className="object-cover" />
        ) : (
          <span className="text-xs text-[#a47b58]">تصویر به‌زودی</span>
        )}
        {discount > 0 && (
          <span className="absolute right-2 top-2 rounded-full bg-rose-700 px-2 py-0.5 text-xs font-bold text-white">
            {discount.toLocaleString("fa-IR")}٪
          </span>
        )}
      </div>

      <h3 className="mt-3 font-bold text-stone-800 group-hover:text-[#795d43]">{title}</h3>
      <p className="mt-1 line-clamp-1 text-sm text-stone-500">{description}</p>

      <div className="mt-auto flex flex-col items-end pt-3">
        <span className="h-4 text-xs text-stone-400 line-through">
          {discount > 0 ? price.toLocaleString("fa-IR") : ""}
        </span>
        <span className="font-bold text-[#795d43]">
          {finalPrice.toLocaleString("fa-IR")} <span className="text-xs">تومان</span>
        </span>
      </div>
    </Link>
  );
}

export default ProductCard;