// src/services/empenhoService.ts
import { api } from './api';

export interface Empenho {
  id: number;
  numeroEmpenho: string;
  dataEmpenho: string;
  valor: number;
  observacao: string;
  despesaId: number;
}

export const getEmpenhos = async () => {
  const response = await api.get<Empenho[]>('/empenhos');
  return response.data;
};

export const createEmpenho = async (empenho: Omit<Empenho, 'id'>) => {
  const response = await api.post<Empenho>('/empenhos', empenho);
  return response.data;
};

export const updateEmpenho = async (id: number, empenho: Empenho) => {
  const response = await api.put<Empenho>(`/empenhos/${id}`, empenho);
  return response.data;
};

export const deleteEmpenho = async (id: number) => {
  await api.delete(`/empenhos/${id}`);
};
