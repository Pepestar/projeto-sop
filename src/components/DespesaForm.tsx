'use client';

import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store';
import { addDespesa, fetchDespesas } from '@/redux/slices/despesaSlice';

type FormInput = {
  numeroProtocolo: string;
  tipo: string;
  dataProtocolo: string;
  dataVencimento: string;
  credor: string;
  descricao: string;
  valor: number;
};

export default function DespesaForm() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<FormInput>();
  const dispatch = useDispatch<AppDispatch>();

  const onSubmit = async (data: FormInput) => {
    try {
      await dispatch(addDespesa(data));
      await dispatch(fetchDespesas());
      reset();
    } catch (error) {
      console.error('Erro ao salvar despesa:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md card-shadow">
      {/* Header do formulário */}
      <div className="px-6 py-4 bg-blue-600 rounded-t-lg">
        <h2 className="text-white text-lg font-semibold">Nova Despesa</h2>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit(onSubmit)} className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Número de Protocolo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Número de Protocolo *
            </label>
            <input
              {...register('numeroProtocolo')}
              placeholder="Ex: 2024001"
              className="input focus-outline"
              required
            />
          </div>

          {/* Tipo de Despesa */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Despesa *
            </label>
            <select
              {...register('tipo')}
              className="input focus-outline"
              required
            >
              <option value="">Selecione o tipo</option>
              <option value="Alimentação">Alimentação</option>
              <option value="Transporte">Transporte</option>
              <option value="Hospedagem">Hospedagem</option>
              <option value="Entretenimento">Entretenimento</option>
              <option value="Compras">Compras</option>
              <option value="Outros">Outros</option>
            </select>
          </div>

          {/* Data do Protocolo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data do Protocolo *
            </label>
            <input
              {...register('dataProtocolo')}
              type="datetime-local"
              className="input focus-outline"
              required
            />
          </div>

          {/* Data de Vencimento */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data de Vencimento *
            </label>
            <input
              {...register('dataVencimento')}
              type="date"
              className="input focus-outline"
              required
            />
          </div>

          {/* Credor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Credor *
            </label>
            <input
              {...register('credor')}
              placeholder="Nome do credor"
              className="input focus-outline"
              required
            />
          </div>

          {/* Valor */}
         <div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Valor *
  </label>
  <div className="relative">
    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm font-medium">
      R$
    </span>
    <input
      {...register('valor', { 
        valueAsNumber: true,
        min: 0.01
      })}
      type="number"
      step="0.01"
      min="0.01"
      placeholder="0,00"
      className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
      required
    />
  </div>
</div>

          {/* Descrição - ocupa 2 colunas */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição *
            </label>
            <textarea
              {...register('descricao')}
              placeholder="Descreva a despesa..."
              rows={3}
              className="input resize-none focus-outline"
              required
            />
          </div>
        </div>

        {/* Botão de envio */}
        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-6 py-3 rounded-md font-medium transition-smooth focus-outline ${
              isSubmitting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 card-shadow-hover'
            } text-white shadow-md`}
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Salvando...</span>
              </div>
            ) : (
              'Salvar Despesa'
            )}
          </button>
        </div>

        {/* Nota sobre campos obrigatórios */}
        <div className="mt-4 text-sm text-gray-500">
          * Campos obrigatórios
        </div>
      </form>
    </div>
  );
}