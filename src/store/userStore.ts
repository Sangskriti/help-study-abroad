import { create } from "zustand";
import { api } from "@/src/lib/axios";

// ✅ Use proper User type
export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

interface UserState {
  users: User[];
  total: number;
  fetchUsers: (skip: number, search?: string) => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  total: 0,
  fetchUsers: async (skip, search = "") => {
    const url = search
      ? `/users/search?q=${encodeURIComponent(search)}`
      : `/users?limit=10&skip=${skip}`;

    const res = await api.get<{ users: User[]; total: number }>(url);

    set({ users: res.data.users, total: res.data.total });
  },
}));
