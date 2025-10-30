import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Usuario {
    email: string;
    nome: string;
}

interface AuthState {
    isAutenticado: boolean;
    usuario: Usuario | null;
}

const initialState: AuthState = {
    isAutenticado: false,
    usuario: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState: initialState,
    reducers: {
        // A action agora recebe apenas os dados do usuário
        loginSucesso: (state, action: PayloadAction<{ usuario: Usuario }>) => {
            state.isAutenticado = true;
            state.usuario = action.payload.usuario;
        },
        logout: (state) => {
            state.isAutenticado = false;
            state.usuario = null;
        }
    }
});

export const { loginSucesso, logout } = authSlice.actions;
export default authSlice.reducer;