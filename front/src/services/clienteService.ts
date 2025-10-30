import api from "./api";

export interface Cliente {
    id: number;
    nome: string;
    email: string;
    telefone: string;
}

export async function buscarTodosClientes(): Promise<Cliente[]> {
    const response = await api.get<Cliente[]>("/clientes");
    return response.data;
}