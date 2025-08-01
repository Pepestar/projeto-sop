'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { fetchDespesas, removeDespesa } from '@/redux/slices/despesaSlice';

export default function DespesaList() {
  const dispatch = useDispatch<AppDispatch>();
  const { data: despesas, loading } = useSelector((state: RootState) => state.despesas);

  useEffect(() => {
    dispatch(fetchDespesas());
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir esta despesa?')) {
      await dispatch(removeDespesa(id));
      dispatch(fetchDespesas());
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600 font-medium">Carregando despesas...</span>
        </div>
      </div>
    );
  }

  if (!Array.isArray(despesas) || despesas.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md">
        <div className="px-6 py-4 bg-gray-50 rounded-t-lg border-b border-gray-200">
          <h2 className="text-gray-800 text-lg font-semibold">Lista de Despesas</h2>
        </div>
        <div className="p-8 text-center empty-state">
          <div className="mb-4">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma despesa encontrada</h3>
          <p className="text-gray-500">Cadastre sua primeira despesa usando o formulário acima.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden card-shadow">
      {/* Header da tabela */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-gray-800 text-lg font-semibold mb-2 sm:mb-0">
            Lista de Despesas
          </h2>
          <div className="text-sm text-gray-500">
            Total: {despesas.length} {despesas.length === 1 ? 'despesa' : 'despesas'}
          </div>
        </div>
      </div>

      {/* Container responsivo da tabela */}
      <div className="overflow-x-auto">
        {/* Tabela para telas maiores */}
        <div className="hidden md:block">
          <table className="min-w-full divide-y divide-gray-200 responsive-table">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider table-header">
                  Protocolo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider table-header">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider table-header">
                  Credor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider table-header">
                  Valor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider table-header">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider table-header">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {despesas.map((despesa, index) => (
                <tr 
                  key={despesa.id} 
                  className={`table-row transition-smooth ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {despesa.numeroProtocolo}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {despesa.tipo}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{despesa.credor}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-green-600 currency-value">
                      {formatCurrency(despesa.valor)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      despesa.status === 'Pago' 
                        ? 'badge-pago'
                        : despesa.status === 'Pendente'
                        ? 'badge-pendente'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {despesa.status || 'Pendente'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDelete(despesa.id)}
                        className="delete-button inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-smooth"
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cards para telas menores */}
        <div className="md:hidden">
          <div className="space-y-4 p-4">
            {despesas.map((despesa) => (
              <div key={despesa.id} className="mobile-card rounded-lg p-4 card-enter">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-medium text-gray-900 text-sm">
                      Protocolo: {despesa.numeroProtocolo}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">{despesa.credor}</p>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {despesa.tipo}
                  </span>
                </div>
                
                <div className="flex justify-between items-center mb-3">
                  <div className="text-lg font-semibold text-green-600 currency-value">
                    {formatCurrency(despesa.valor)}
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    despesa.status === 'Pago' 
                      ? 'badge-pago'
                      : despesa.status === 'Pendente'
                      ? 'badge-pendente'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {despesa.status || 'Pendente'}
                  </span>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => handleDelete(despesa.id)}
                    className="delete-button inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-smooth"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer com resumo */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm text-gray-600">
          <div>
            Valor total: <span className="font-semibold text-green-600 currency-value">
              {formatCurrency(despesas.reduce((total, despesa) => total + despesa.valor, 0))}
            </span>
          </div>
          <div className="mt-2 sm:mt-0">
            Última atualização: {new Date().toLocaleString('pt-BR')}
          </div>
        </div>
      </div>
    </div>
  );
}