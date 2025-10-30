import api from "./api";

// Interface para definir a estrutura de dados de uma Campanha
export interface Campanha {
    id: number;
    nome: string;
    descricao: string;
    dataInicio: string; // O HTML input 'date' trabalha com strings no formato YYYY-MM-DD
    dataFim: string;
    orcamento: number;
    empresaId: number; // ID da empresa à qual a campanha pertence
}

// Tipo para o payload de criação/atualização, omitindo o 'id'
export type CampanhaPayload = Omit<Campanha, 'id'>;

export async function buscarTodasCampanhas(): Promise<Campanha[]> {
    const response = await api.get<Campanha[]>("/campanhas");
    return response.data;
}

export async function criarCampanha(campanha: CampanhaPayload): Promise<Campanha> {
    const response = await api.post<Campanha>("/campanhas", campanha);
    return response.data;
}

export async function atualizarCampanha(id: number, campanha: CampanhaPayload): Promise<Campanha> {
    const response = await api.put<Campanha>(`/campanhas/${id}`, campanha);
    return response.data;
}

export async function deletarCampanha(id: number): Promise<void> {
    await api.delete(`/campanhas/${id}`);
}