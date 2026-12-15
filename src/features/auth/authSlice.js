import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  token: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Se déconnecter = revenir exactement à l'état de départ
    logout: () => initialState,
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer
