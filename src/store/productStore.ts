import { create } from "zustand";
import { api } from "@/src/lib/axios";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  
}

interface ProductState {
  products: Product[];
  fetchProducts: (skip: number, search?: string) => Promise<void>;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],

  fetchProducts: async (skip, search = "") => {
    const url = search
      ? `/products/search?q=${encodeURIComponent(search)}`
      : `/products?limit=10&skip=${skip}`;

    const res = await api.get<{ products: Product[] }>(url);

    set({ products: res.data.products });
  },
}));
