import api from "./api";

export interface Empresa {
    id: number;
    nome: string;
    cnpj: string;
}

export async function buscarTodasEmpresas(): Promise<Empresa[]> {
    const response = await api.get<Empresa[]>("/empresas");
    return response.data;
}

export async function criarEmpresa(empresa: Empresa): Promise<Empresa> {
    const response = await api.post<Empresa>("/empresas", empresa);
    return response.data;
}

export async function atualizarEmpresa(id: number, empresa: Empresa): Promise<Empresa> {
    const response = await api.put<Empresa>(`/empresas/${id}`, empresa);
    return response.data;
}

export async function deletarEmpresa(id: number): Promise<void> {
    await api.delete(`/empresas/${id}`);
}