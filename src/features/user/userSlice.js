import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getUserProfile } from '../../services/api';
import { login, logout } from '../auth/authSlice';

// Le tiroir user : la fiche du client connecté
const initialState = {
  firstName: null,
  lastName: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// Le thunk : va chercher la fiche du client avec le token du tiroir auth.
// Succès : la fiche renvoyée devient action.payload (lue par le cas fulfilled).
// Échec : action.payload vaut { message, status }. rejected lit message, la 6f lira status.
export const fetchProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const profile = await getUserProfile(token);
      return profile;
    } catch (error) {
      return rejectWithValue({ message: error.message, status: error.status });
    }
  },
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  extraReducers: (builder) => {
    builder
      // L'appel part : on affiche le chargement et on efface l'ancienne erreur
      .addCase(fetchProfile.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      // La fiche arrive : on la range, et on efface l'erreur d'un rejected arrivé en retard
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.firstName = action.payload.firstName;
        state.lastName = action.payload.lastName;
        state.error = null;
      })
      // payload n'existe qu'avec rejectWithValue (pas après un abort, par exemple)
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message ?? action.error.message;
      })
      // Ce tiroir écoute aussi le tiroir auth : il se vide à la déconnexion et à chaque connexion,
      // pour qu'une nouvelle session reparte d'un tiroir vide, sans le nom du client précédent
      .addCase(logout, () => initialState)
      .addCase(login.fulfilled, () => initialState);
  },
});

export default userSlice.reducer;
