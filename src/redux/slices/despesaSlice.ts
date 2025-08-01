import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

// Tipos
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
  dataCriacao: string;
}

interface DespesaState {
  data: Despesa[];
  loading: boolean;
  error: string | null;
}

// Estado inicial
const initialState: DespesaState = {
  data: [],
  loading: false,
  error: null,
};

// Helper functions para localStorage
const STORAGE_KEY = 'despesas_financeiro';

const loadFromStorage = (): Despesa[] => {
  try {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  } catch (error) {
    console.error('Erro ao carregar dados do localStorage:', error);
    return [];
  }
};

const saveToStorage = (despesas: Despesa[]): void => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(despesas));
    }
  } catch (error) {
    console.error('Erro ao salvar dados no localStorage:', error);
  }
};

const generateId = (): number => {
  return Date.now() + Math.random();
};

// Async thunks
export const fetchDespesas = createAsyncThunk(
  'despesas/fetchDespesas',
  async () => {
    // Simula delay de API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const despesas = loadFromStorage();
    return despesas;
  }
);

export const addDespesa = createAsyncThunk(
  'despesas/addDespesa',
  async (despesaData: Omit<Despesa, 'id' | 'dataCriacao'>) => {
    // Simula delay de API
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const novaDespesa: Despesa = {
      ...despesaData,
      id: generateId(),
      dataCriacao: new Date().toISOString(),
      status: despesaData.status || 'Pendente'
    };
    
    const despesasExistentes = loadFromStorage();
    const despesasAtualizadas = [...despesasExistentes, novaDespesa];
    
    saveToStorage(despesasAtualizadas);
    
    return novaDespesa;
  }
);

export const removeDespesa = createAsyncThunk(
  'despesas/removeDespesa',
  async (id: number) => {
    // Simula delay de API
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const despesasExistentes = loadFromStorage();
    const despesasAtualizadas = despesasExistentes.filter(despesa => despesa.id !== id);
    
    saveToStorage(despesasAtualizadas);
    
    return id;
  }
);

export const updateDespesa = createAsyncThunk(
  'despesas/updateDespesa',
  async ({ id, updates }: { id: number; updates: Partial<Despesa> }) => {
    // Simula delay de API
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const despesasExistentes = loadFromStorage();
    const despesasAtualizadas = despesasExistentes.map(despesa =>
      despesa.id === id ? { ...despesa, ...updates } : despesa
    );
    
    saveToStorage(despesasAtualizadas);
    
    return { id, updates };
  }
);

// Slice
const despesaSlice = createSlice({
  name: 'despesas',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setDespesas: (state, action: PayloadAction<Despesa[]>) => {
      state.data = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch despesas
      .addCase(fetchDespesas.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDespesas.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchDespesas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar despesas';
      })
      
      // Add despesa
      .addCase(addDespesa.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addDespesa.fulfilled, (state, action) => {
        state.loading = false;
        state.data.push(action.payload);
        state.error = null;
      })
      .addCase(addDespesa.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao adicionar despesa';
      })
      
      // Remove despesa
      .addCase(removeDespesa.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeDespesa.fulfilled, (state, action) => {
        state.loading = false;
        state.data = state.data.filter(despesa => despesa.id !== action.payload);
        state.error = null;
      })
      .addCase(removeDespesa.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao remover despesa';
      })
      
      // Update despesa
      .addCase(updateDespesa.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDespesa.fulfilled, (state, action) => {
        state.loading = false;
        const { id, updates } = action.payload;
        const index = state.data.findIndex(despesa => despesa.id === id);
        if (index !== -1) {
          state.data[index] = { ...state.data[index], ...updates };
        }
        state.error = null;
      })
      .addCase(updateDespesa.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao atualizar despesa';
      });
  },
});

export const { clearError, setDespesas } = despesaSlice.actions;
export default despesaSlice.reducer;