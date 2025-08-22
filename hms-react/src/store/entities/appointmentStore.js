import { create } from 'zustand'
const useAppointments = create((set)=> ({
  items: [],
  set: (items)=> set({ items }),
  add: (item)=> set((s)=> ({ items: [item, ...s.items] }))
}))
export default useAppointments
