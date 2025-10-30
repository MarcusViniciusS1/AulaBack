import api from "./api";

export interface IUsuario {
    id: number;
    nome: string;
    CPF: string;
    email: string;
    role: string;
    senha?: string; // Senha é opcional ao listar/editar
    empresaId?: number; // ID da empresa à qual o utilizador pertence
}

export type UsuarioPayload = Omit<IUsuario, 'id'>;

export async function buscarTodosUsuarios(): Promise<IUsuario[]> {
    const response = await api.get<IUsuario[]>("/usuarios");
    return response.data;
}

export async function criarOuAtualizarUsuario(usuario: Partial<IUsuario>): Promise<IUsuario> {
    // O backend usa o mesmo endpoint POST para criar e atualizar
    const response = await api.post<IUsuario>("/usuarios", usuario);
    return response.data;
}

export async function deletarUsuario(id: number): Promise<void> {
    await api.delete(`/usuarios/${id}`);
}