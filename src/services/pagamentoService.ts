// src/services/pagamentoService.ts
import { api } from './api';

export interface Pagamento {
  id: number;
  numeroPagamento: string;
  dataPagamento: string;
  valor: number;
  observacao: string;
  empenhoId: number;
}

export const getPagamentos = async () => {
  const response = await api.get<Pagamento[]>('/pagamentos');
  return response.data;
};

export const createPagamento = async (pagamento: Omit<Pagamento, 'id'>) => {
  const response = await api.post<Pagamento>('/pagamentos', pagamento);
  return response.data;
};

export const updatePagamento = async (id: number, pagamento: Pagamento) => {
  const response = await api.put<Pagamento>(`/pagamentos/${id}`, pagamento);
  return response.data;
};

export const deletePagamento = async (id: number) => {
  await api.delete(`/pagamentos/${id}`);
};
