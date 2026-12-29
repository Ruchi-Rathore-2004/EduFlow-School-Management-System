import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { clearCsrfToken, getCsrfToken, setCsrfToken } from '../../api';

const storedUser = (() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); }
    catch (_error) { localStorage.removeItem('user'); return null; }
})();

axios.defaults.withCredentials = true;
axios.interceptors.request.use(async (config) => {
    if (['post', 'put', 'patch', 'delete'].includes((config.method || 'get').toLowerCase())) {
        const token = await getCsrfToken();
        config.headers['X-CSRF-Token'] = token;
    }
    return config;
});
axios.interceptors.response.use((response) => response, (error) => {
    const requestUrl = error.config?.url || '';
    const isLoginRequest = /\/(Admin|Teacher|Student)Login(?:\?|$)/.test(requestUrl);
    if (error.response?.status === 401 && !isLoginRequest) {
        localStorage.removeItem('user');
        clearCsrfToken();
        window.location.assign('/');
    }
    return Promise.reject(error);
});

const initialState = {
    status: 'idle',
    userDetails: [],
    tempDetails: [],
    loading: false,
    currentUser: storedUser,
    currentRole: storedUser?.role || null,
    error: null,
    response: null,
    darkMode: true
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        authRequest: (state) => {
            state.status = 'loading';
        },
        underControl: (state) => {
            state.status = 'idle';
            state.response = null;
        },
        stuffAdded: (state, action) => {
            state.status = 'added';
            state.response = null;
            state.error = null;
            state.tempDetails = action.payload;
        },
        authSuccess: (state, action) => {
            const { csrfToken, ...user } = action.payload;
            if (csrfToken) setCsrfToken(csrfToken);
            state.status = 'success';
            state.currentUser = user;
            state.currentRole = user.role;
            localStorage.setItem('user', JSON.stringify(user));
            state.response = null;
            state.error = null;
        },
        authFailed: (state, action) => {
            state.status = 'failed';
            state.response = action.payload;
        },
        authError: (state, action) => {
            state.status = 'error';
            state.error = action.payload;
        },
        authLogout: (state) => {
            localStorage.removeItem('user');
            clearCsrfToken();
            state.currentUser = null;
            state.status = 'idle';
            state.error = null;
            state.currentRole = null
        },

        doneSuccess: (state, action) => {
            state.userDetails = action.payload;
            state.loading = false;
            state.error = null;
            state.response = null;
        },
        getDeleteSuccess: (state) => {
            state.loading = false;
            state.error = null;
            state.response = null;
        },

        getRequest: (state) => {
            state.loading = true;
            state.error = null;
            state.response = null;
        },
        getFailed: (state, action) => {
            state.response = action.payload;
            state.loading = false;
            state.error = null;
        },
        getError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        toggleDarkMode: (state) => {
            state.darkMode = !state.darkMode;
        }
    },
});

export const {
    authRequest,
    underControl,
    stuffAdded,
    authSuccess,
    authFailed,
    authError,
    authLogout,
    doneSuccess,
    getDeleteSuccess,
    getRequest,
    getFailed,
    getError,
    toggleDarkMode
} = userSlice.actions;

export const userReducer = userSlice.reducer;
