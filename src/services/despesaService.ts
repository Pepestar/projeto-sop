// src/services/despesaService.ts
import { api } from './api';

export interface Despesa {
  id: number;
  numeroProtocolo: string;
  tipo: string;
  dataProtocolo: string;
  dataVencimento: string;
  credor: string;
  descricao: string;
  valor: number;
  status?: string;
}

export const getDespesas = async () => {
  const response = await api.get<Despesa[]>('/despesas');
  return response.data;   // deve ser array aqui!
};


export const getDespesaById = async (id: number) => {
  const response = await api.get<Despesa>(`/despesas/${id}`);
  return response.data;
};

export const createDespesa = async (despesa: Omit<Despesa, 'id'>) => {
  const response = await api.post<Despesa>('/despesas', despesa);
  return response.data;
};

export const updateDespesa = async (id: number, despesa: Despesa) => {
  const response = await api.put<Despesa>(`/despesas/${id}`, despesa);
  return response.data;
};

export const deleteDespesa = async (id: number) => {
  await api.delete(`/despesas/${id}`);
};
