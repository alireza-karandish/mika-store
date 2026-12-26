export type Banner = {
  id: string;
  src: string;
  caption: string;
  href:string
};

export const BANNERS: Banner[] = [
  { id: "1", src: "/banners/img1.png", caption: "Caption Text" ,href:"/store/makeup"},
  { id: "2", src: "/banners/img2.png", caption: "Caption Two" , href: "/store/perfume" },
  { id: "3", src: "/banners/img3.png", caption: "Caption Three" , href: "/store/skincare"},
];