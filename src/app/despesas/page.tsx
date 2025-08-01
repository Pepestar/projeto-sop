'use client';

import { useState } from 'react';
import DespesaForm from '@/components/DespesaForm';
import DespesaList from '@/components/DespesaList';

export default function DespesasPage() {
  const [showForm, setShowForm] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Container principal */}
      <div className="table-container px-4 py-6">
        
        {/* Header da página */}
        <div className="section-spacing">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden card-shadow">
            {/* Barra superior */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center space-x-3 mb-3 sm:mb-0">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-white text-xl font-bold">Sistema de Controle Financeiro</h1>
                    <p className="text-blue-100 text-sm">Gerencie suas despesas de forma eficiente</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowForm(!showForm)}
                    className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-smooth focus-outline ${
                      showForm 
                        ? 'bg-white/20 text-white hover:bg-white/30' 
                        : 'bg-white text-blue-700 hover:bg-blue-50'
                    }`}
                  >
                    {showForm ? (
                      <>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                        </svg>
                        Ocultar Cadastro
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Nova Despesa
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Estatísticas rápidas */}
            <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
              <div className="flex flex-wrap items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Sistema Online
                  </span>
                  <span>Versão 2.0</span>
                </div>
                <div className="mt-2 sm:mt-0">
                  {new Date().toLocaleDateString('pt-BR', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Formulário de cadastro com animação */}
        <div className={`section-spacing transition-smooth ${
          showForm 
            ? 'opacity-100 transform translate-y-0' 
            : 'opacity-0 transform -translate-y-4 pointer-events-none h-0 overflow-hidden'
        }`}>
          <DespesaForm />
        </div>

        {/* Lista de despesas */}
        <div className="section-spacing">
          <DespesaList />
        </div>

        {/* Footer */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden card-shadow">
            <div className="px-6 py-4 bg-gray-50">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                  <span className="font-medium">Sistema de Controle Financeiro</span>
                  <span className="text-gray-400">|</span>
                  <span>Desenvolvido com Next.js & TypeScript</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span>© 2025 - Todos os direitos reservados</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}