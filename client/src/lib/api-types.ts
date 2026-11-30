export type MenuCategory = "BURGERS" | "SIDES" | "DRINKS";

export type ApiMenuItem = {
  _id: string;
  name: string;
  description: string;
  priceCents: number;
  category: MenuCategory;
  imagePath: string | null;
  sortOrder: number;
};

export type ApiSpiceItem = {
  _id: string;
  name: string;
  description: string;
  heatLevel: number;
  priceCents: number;
  sortOrder: number;
};

export type MenuResponse = { items: ApiMenuItem[] };
export type SpicesResponse = { items: ApiSpiceItem[] };
