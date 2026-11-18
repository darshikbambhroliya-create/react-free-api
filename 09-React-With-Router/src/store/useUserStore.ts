import { create } from 'zustand'

interface UserState {
  userName: string
  setUserName: (name: string) => void
}

const useUserStore = create<UserState>((set) => ({
  userName: 'Darshik',

  setUserName: (name) => set({ userName: name }),
}))

export default useUserStore
