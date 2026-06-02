import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { notifications } from '../data/mockData';

interface PreferencesState {
  city: string;
  search: string;
}

interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
}

interface AuthState {
  token: string | null;
  user: UserProfile | null;
}

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState: { city: 'Vijayawada', search: '' } satisfies PreferencesState,
  reducers: {
    setCity: (state, action: PayloadAction<string>) => {
      state.city = action.payload;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
  },
});

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: ['route-101', 'route-202'],
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const index = state.indexOf(action.payload);
      if (index >= 0) state.splice(index, 1);
      else state.push(action.payload);
    },
  },
});

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: notifications,
  reducers: {
    markAllRead: (state) => {
      state.forEach((notification) => {
        notification.unread = false;
      });
    },
  },
});

const storedUser = localStorage.getItem('authUser');
const storedToken = localStorage.getItem('authToken');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: storedToken,
    user: storedUser ? JSON.parse(storedUser) : null,
  } satisfies AuthState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<AuthState>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem('authToken', action.payload.token ?? '');
      localStorage.setItem('authUser', JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    },
  },
});

export const store = configureStore({
  reducer: {
    preferences: preferencesSlice.reducer,
    favorites: favoritesSlice.reducer,
    notifications: notificationsSlice.reducer,
    auth: authSlice.reducer,
  },
});

export const { setCity, setSearch } = preferencesSlice.actions;
export const { toggleFavorite } = favoritesSlice.actions;
export const { markAllRead } = notificationsSlice.actions;
export const { loginSuccess, logout } = authSlice.actions;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
