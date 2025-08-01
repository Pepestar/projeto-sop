// src/components/Layout.tsx
import Link from 'next/link';
import { ReactNode, useState } from 'react';

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 shadow-md">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            {/* Logo iDinheiro */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <h1 className="text-white text-2xl font-bold">
                i<span className="font-normal">Dinheiro</span>
              </h1>
            </div>
            
            {/* Título da página */}
            <h2 className="text-white text-xl ml-8">Orçamento para Viagem</h2>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-6 text-white">
            <Link href="/despesas" className="hover:text-blue-200 transition">
              Despesas
            </Link>
            <Link href="/orcamento" className="hover:text-blue-200 transition">
              Orçamento
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden focus:outline-none"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="md:hidden bg-blue-700 border-t border-blue-500">
            <ul className="flex flex-col p-4 space-y-2 text-white">
              <li>
                <Link
                  href="/despesas"
                  className="block px-2 py-2 rounded hover:bg-blue-800"
                  onClick={() => setMenuOpen(false)}
                >
                  Despesas
                </Link>
              </li>
              <li>
                <Link
                  href="/orcamento"
                  className="block px-2 py-2 rounded hover:bg-blue-800"
                  onClick={() => setMenuOpen(false)}
                >
                  Orçamento
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tabela de Entrada (2/3 da tela) */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-600">
                    <th className="px-4 py-3 text-left text-white font-semibold">Descrição</th>
                    <th className="px-4 py-3 text-left text-white font-semibold">Categoria</th>
                    <th className="px-4 py-3 text-left text-white font-semibold">Preço</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Linhas vazias para entrada de dados */}
                  {[...Array(12)].map((_, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="px-4 py-3 border-r border-gray-200">
                        <input
                          type="text"
                          className="w-full border-none outline-none focus:bg-blue-50 p-1"
                          placeholder=""
                        />
                      </td>
                      <td className="px-4 py-3 border-r border-gray-200">
                        <input
                          type="text"
                          className="w-full border-none outline-none focus:bg-blue-50 p-1"
                          placeholder=""
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          className="w-full border-none outline-none focus:bg-blue-50 p-1"
                          placeholder=""
                        />
                      </td>
                    </tr>
                  ))}
                  {/* Linha de Total */}
                  <tr className="bg-blue-600">
                    <td className="px-4 py-3 text-white font-bold" colSpan={2}>Total</td>
                    <td className="px-4 py-3 text-white font-bold">0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Painel de Orçamentos e Despesas (1/3 da tela) */}
          <div className="lg:col-span-1">
            <div className="bg-blue-100 rounded-lg shadow-md p-4">
              <h3 className="text-blue-800 font-bold text-lg mb-4">Orçamentos e Despesas</h3>
              
              {/* Orçamento Total */}
              <div className="mb-4">
                <div className="bg-blue-600 text-white px-3 py-2 rounded-t font-semibold">
                  Orçamento Total
                </div>
                <div className="bg-white border border-blue-600 px-3 py-4 rounded-b">
                  <input
                    type="number"
                    className="w-full border-none outline-none text-lg"
                    placeholder="0,00"
                  />
                </div>
              </div>

              {/* Despesas Totais */}
              <div className="mb-4">
                <div className="bg-blue-600 text-white px-3 py-2 rounded-t font-semibold">
                  Despesas Totais
                </div>
                <div className="bg-white border border-blue-600 px-3 py-4 rounded-b">
                  <input
                    type="number"
                    className="w-full border-none outline-none text-lg"
                    placeholder="0,00"
                    readOnly
                  />
                </div>
              </div>

              {/* Diferença */}
              <div className="mb-4">
                <div className="bg-blue-600 text-white px-3 py-2 rounded-t font-semibold">
                  Diferença
                </div>
                <div className="bg-white border border-blue-600 px-3 py-4 rounded-b">
                  <div className="text-lg font-semibold">0</div>
                </div>
              </div>

              {/* Legendas coloridas */}
              <div className="mt-6 space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-cyan-500 rounded"></div>
                  <div className="w-3 h-3 bg-blue-400 rounded"></div>
                  <div className="w-3 h-3 bg-red-400 rounded"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo adicional das páginas */}
        <div className="mt-6">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center py-4">
        <p className="text-sm">&copy; {new Date().getFullYear()} iDinheiro - Controle Financeiro</p>
      </footer>
    </div>
  );
}