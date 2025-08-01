// src/components/PagamentoForm.tsx
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addPagamento, fetchPagamentos } from '@/redux/slices/pagamentoSlice';
import { AppDispatch } from '@/redux/store';

type FormInput = {
  numeroPagamento: string;
  dataPagamento: string;
  valor: number;
  observacao: string;
};

interface Props {
  empenhoId: number;
}

export default function PagamentoForm({ empenhoId }: Props) {
  const { register, handleSubmit, reset } = useForm<FormInput>();
  const dispatch = useDispatch<AppDispatch>();

  const onSubmit = async (data: FormInput) => {
    await dispatch(addPagamento({ ...data, empenhoId }));
    await dispatch(fetchPagamentos());
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-4 bg-white p-6 rounded shadow">
      <input {...register('numeroPagamento')} placeholder="Número do Pagamento" className="input" required />
      <input {...register('dataPagamento')} type="date" className="input" required />
      <input {...register('valor', { valueAsNumber: true })} type="number" placeholder="Valor" className="input" required />
      <input {...register('observacao')} placeholder="Observação" className="input" />
      <button type="submit" className="col-span-2 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
        Salvar Pagamento
      </button>
    </form>
  );
}
