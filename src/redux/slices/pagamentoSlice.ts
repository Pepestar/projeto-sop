// src/redux/slices/pagamentoSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getPagamentos,
  createPagamento,
  updatePagamento,
  deletePagamento,
  Pagamento,
} from '@/services/pagamentoService';

interface State {
  data: Pagamento[];
  loading: boolean;
  error: string | null;
}

const initialState: State = {
  data: [],
  loading: false,
  error: null,
};

export const fetchPagamentos = createAsyncThunk('pagamentos/fetchAll', getPagamentos);
export const addPagamento = createAsyncThunk('pagamentos/create', createPagamento);
export const editPagamento = createAsyncThunk(
  'pagamentos/update',
  ({ id, pagamento }: { id: number; pagamento: Pagamento }) => updatePagamento(id, pagamento)
);
export const removePagamento = createAsyncThunk('pagamentos/delete', deletePagamento);

const pagamentoSlice = createSlice({
  name: 'pagamentos',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPagamentos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPagamentos.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchPagamentos.rejected, (state, action) => {
        state.error = action.error.message || 'Erro ao carregar pagamentos';
        state.loading = false;
      });
  },
});

export default pagamentoSlice.reducer;
