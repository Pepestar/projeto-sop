// src/components/PagamentoList.tsx
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPagamentos, removePagamento } from '@/redux/slices/pagamentoSlice';
import { RootState, AppDispatch } from '@/redux/store';

interface Props {
  empenhoId: number;
}

export default function PagamentoList({ empenhoId }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const { data: pagamentos, loading } = useSelector((state: RootState) => state.pagamentos);

  useEffect(() => {
    dispatch(fetchPagamentos());
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    await dispatch(removePagamento(id));
    dispatch(fetchPagamentos());
  };

  if (loading) return <p>Carregando pagamentos...</p>;

  const filtered = pagamentos.filter((p) => p.empenhoId === empenhoId);

  return (
    <div className="overflow-x-auto">
      <table className="table-auto w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Número</th>
            <th className="p-2">Data</th>
            <th className="p-2">Valor</th>
            <th className="p-2">Observação</th>
            <th className="p-2">Ações</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-2">{p.numeroPagamento}</td>
              <td className="p-2">{p.dataPagamento}</td>
              <td className="p-2">R$ {p.valor.toFixed(2)}</td>
              <td className="p-2">{p.observacao}</td>
              <td className="p-2">
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center p-4">
                Nenhum pagamento para este empenho.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
