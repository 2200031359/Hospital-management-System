import { create } from 'zustand'
const usePatients = create((set)=> ({
  items: [],
  set: (items)=> set({ items }),
  add: (item)=> set((s)=> ({ items: [item, ...s.items] }))
}))
export default usePatients
