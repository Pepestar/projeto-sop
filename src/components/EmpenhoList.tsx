// src/components/EmpenhoList.tsx
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmpenhos, removeEmpenho } from '@/redux/slices/empenhoSlice';
import { RootState, AppDispatch } from '@/redux/store';

interface Props {
  despesaId: number;
}

export default function EmpenhoList({ despesaId }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const { data: empenhos, loading } = useSelector((state: RootState) => state.empenhos);

  useEffect(() => {
    dispatch(fetchEmpenhos());
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    await dispatch(removeEmpenho(id));
    dispatch(fetchEmpenhos());
  };

  if (loading) return <p>Carregando empenhos...</p>;

  const filtered = empenhos.filter((e) => e.despesaId === despesaId);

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
          {filtered.map((e) => (
            <tr key={e.id} className="border-t">
              <td className="p-2">{e.numeroEmpenho}</td>
              <td className="p-2">{e.dataEmpenho}</td>
              <td className="p-2">R$ {e.valor.toFixed(2)}</td>
              <td className="p-2">{e.observacao}</td>
              <td className="p-2">
                <button
                  onClick={() => handleDelete(e.id)}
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
                Nenhum empenho para esta despesa.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
