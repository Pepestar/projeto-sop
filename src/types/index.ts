// src/types/index.ts

export type StatusDespesa =
  | 'Aguardando Empenho'
  | 'Parcialmente Empenhada'
  | 'Aguardando Pagamento'
  | 'Parcialmente Paga'
  | 'Paga';

export type TipoDespesa = 'Obra de Edificação' | 'Obra de Rodovias' | 'Outros';

export interface Pagamento {
  id: string;
  numeroPagamento: string;
  dataPagamento: string; // dd/MM/yyyy
  valorPagamento: number;
  observacao: string;
  empenhoId: string;
}

export interface Empenho {
  id: string;
  numeroEmpenho: string;
  dataEmpenho: string; // dd/MM/yyyy
  valorEmpenho: number;
  observacao: string;
  despesaId: string;
  pagamentos?: Pagamento[];
}

export interface Despesa {
  id: string;
  numeroProtocolo: string;
  tipoDespesa: TipoDespesa;
  dataProtocolo: string; // dd/MM/yyyy HH:mm
  dataVencimento: string; // dd/MM/yyyy
  credor: string;
  descricao: string;
  valor: number;
  status?: StatusDespesa;
  empenhos?: Empenho[];
}
