// src/infrastructure/persistence/form.store.ts
import { create } from "zustand";
import { CreateSpaceFormValues, CreateSpacePayload } from "@/domain/schemas/createSpace.schema";

interface FormStore {
  data: Partial<CreateSpaceFormValues>;
  updateData: (newData: Partial<CreateSpaceFormValues>) => void;
}

export const useFormStore = create<FormStore>((set) => ({
  data: {},
  updateData: (newData) => 
    set((state) => ({ data: { ...state.data, ...newData } })),
}));

//// 


interface FormState2 {
  data: Partial<CreateSpacePayload>;
  updateData: (values: Partial<CreateSpacePayload>) => void;
  clearStore: () => void;
}

export const useFormStore2 = create<FormState2>((set) => ({
  data: {},
  updateData: (values) => set((state) => ({ data: { ...state.data, ...values } })),
  clearStore: () => set({ data: {} }),
}));
