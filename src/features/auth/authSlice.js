import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginUser } from '../../services/api';

// La clé sous laquelle le navigateur garde le token (localStorage ou sessionStorage)
const TOKEN_KEY = 'token';

// Le tiroir vide : c'est là que revient logout
const emptyState = {
  token: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// Au démarrage de l'app, on reprend le token gardé par le navigateur, s'il y en a un
const initialState = {
  ...emptyState,
  token: localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY),
};

// Le thunk : appelle l'API, puis envoie tout seul 3 actions :
// 'auth/login/pending', 'auth/login/fulfilled' ou 'auth/login/rejected'
export const login = createAsyncThunk('auth/login', async ({ email, password, rememberMe }) => {
  const token = await loginUser(email, password);
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem(TOKEN_KEY, token);
  return token;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Se déconnecter = revenir au tiroir vide (pas à initialState, qui peut contenir un token gardé)
    logout: () => emptyState,
  },
  extraReducers: (builder) => {
    builder
      // L'appel part : on affiche le chargement et on efface l'ancienne erreur
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.token = action.payload;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;

// Le thunk de déconnexion, écrit « à la main » : une fonction qui renvoie (dispatch) => { ... }.
// Pas de createAsyncThunk ici : il n'y a pas d'appel API à attendre, donc pas de pending/fulfilled/rejected.
// Vider les casiers du navigateur est un effet de bord : sa place est ici, pas dans le reducer logout.
export const logoutUser = () => (dispatch) => {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  dispatch(logout());
};

export default authSlice.reducer;
