export type Product = {
  id: string;
  categoryId: string;
  subId: string;
  title: string;
  description: string;
  price: number;
  discount: number; // تغییر: درصد تخفیف (۰ یعنی بدون تخفیف)
  rating: number; // تغییر
  reviewCount: number; // تغییر
  image: string; // تغییر
};