// Centralised API service. Currently returns dummy data with a small artificial
// delay so loading states are observable. Swap the bodies for real axios calls
// when a backend is ready — the function signatures stay the same.
import axios from "axios";
import { products, sellers, categories, leads, users, type Product, type Seller, type Lead, type User } from "@/data/mockData";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
});

const wait = <T,>(data: T, ms = 350) => new Promise<T>((res) => setTimeout(() => res(data), ms));

export const ProductService = {
  list: () => wait([...products]),
  get: (id: string) => wait(products.find((p) => p.id === id) || null),
  search: (q: string) =>
    wait(products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.tags.some((t) => t.toLowerCase().includes(q.toLowerCase())))),
  byCategory: (categoryId: string) => wait(products.filter((p) => p.categoryId === categoryId)),
  bySeller: (sellerId: string) => wait(products.filter((p) => p.sellerId === sellerId)),
  create: (data: Partial<Product>) => wait({ ...data, id: `p${Date.now()}` } as Product),
  update: (id: string, data: Partial<Product>) => wait({ id, ...data } as Product),
  remove: (id: string) => wait({ id, deleted: true }),
};

export const SellerService = {
  list: () => wait([...sellers]),
  get: (id: string) => wait(sellers.find((s) => s.id === id) || null),
};

export const CategoryService = {
  list: () => wait([...categories]),
};

export const LeadService = {
  list: () => wait([...leads]),
  bySeller: (sellerId: string) => {
    const ids = products.filter((p) => p.sellerId === sellerId).map((p) => p.id);
    return wait(leads.filter((l) => ids.includes(l.productId)));
  },
  byBuyer: (_buyerId: string) => wait([...leads]),
  create: (data: Partial<Lead>) =>
    wait({ ...data, id: `l${Date.now()}`, status: "new", createdAt: new Date().toISOString().slice(0, 10) } as Lead),
};

export const UserService = {
  list: () => wait([...users]),
  remove: (id: string) => wait({ id, deleted: true }),
};
