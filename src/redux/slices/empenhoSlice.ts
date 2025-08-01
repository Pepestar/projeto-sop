// src/redux/slices/empenhoSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getEmpenhos,
  createEmpenho,
  updateEmpenho,
  deleteEmpenho,
  Empenho,
} from '@/services/empenhoService';

interface State {
  data: Empenho[];
  loading: boolean;
  error: string | null;
}

const initialState: State = {
  data: [],
  loading: false,
  error: null,
};

export const fetchEmpenhos = createAsyncThunk('empenhos/fetchAll', getEmpenhos);
export const addEmpenho = createAsyncThunk('empenhos/create', createEmpenho);
export const editEmpenho = createAsyncThunk('empenhos/update', ({ id, empenho }: { id: number; empenho: Empenho }) =>
  updateEmpenho(id, empenho)
);
export const removeEmpenho = createAsyncThunk('empenhos/delete', deleteEmpenho);

const empenhoSlice = createSlice({
  name: 'empenhos',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmpenhos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmpenhos.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchEmpenhos.rejected, (state, action) => {
        state.error = action.error.message || 'Erro ao carregar empenhos';
        state.loading = false;
      });
  },
});

export default empenhoSlice.reducer;
