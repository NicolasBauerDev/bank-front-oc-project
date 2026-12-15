import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { loginUser } from '../../services/api'

const initialState = {
  token: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
}

// Le thunk : appelle l'API, puis envoie tout seul 3 actions :
// 'auth/login/pending', 'auth/login/fulfilled' ou 'auth/login/rejected'
export const login = createAsyncThunk(
  'auth/login',
  ({ email, password }) => loginUser(email, password),
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Se déconnecter = revenir à l'état de départ
    logout: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // L'appel part : on affiche le chargement et on efface l'ancienne erreur
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.token = action.payload
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer
