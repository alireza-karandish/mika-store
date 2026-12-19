export type Banner = {
  id: string;
  src: string;
  caption: string;
};

export const BANNERS: Banner[] = [
  { id: "1", src: "/banners/img1.jpg", caption: "Caption Text" },
  { id: "2", src: "/banners/img2.jpg", caption: "Caption Two" },
  { id: "3", src: "/banners/img3.jpg", caption: "Caption Three" },
];