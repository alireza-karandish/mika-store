export type SubCategory = { id: string; title: string };

export type Category = {
  id: string;
  title: string;
  subCategories: SubCategory[];
};