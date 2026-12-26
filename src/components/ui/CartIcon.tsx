function CartIcon({ count = 0 }: { count?: number }) {
  return (
    <span className="relative inline-flex">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 7H6" />
      </svg>

      {count > 0 && (
        <span className="absolute -top-2 -left-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#795d43] px-1 text-xs text-white">
          {count.toLocaleString("fa-IR")}
        </span>
      )}
    </span>
  );
}

export default CartIcon;