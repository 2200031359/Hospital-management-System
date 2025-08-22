import { create } from 'zustand'
const useUi = create((set)=>({ loading:false, setLoading:(v)=>set({loading:!!v}) }))
export default useUi
