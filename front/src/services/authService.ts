import api from "./api";

export interface LoginRequest {
    email: string,
    senha: string
}

// A função agora é 'void', pois o sucesso é indicado pelo status 200
// e pelo cookie que o navegador recebe.
export async function LoginNovo(loginRequest : LoginRequest): Promise<void> {
    await api.post("auth/login", loginRequest);
}