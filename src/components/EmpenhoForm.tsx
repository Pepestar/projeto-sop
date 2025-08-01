// src/components/EmpenhoForm.tsx
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addEmpenho, fetchEmpenhos } from '@/redux/slices/empenhoSlice';
import { AppDispatch } from '@/redux/store';

type FormInput = {
  numeroEmpenho: string;
  dataEmpenho: string;
  valor: number;
  observacao: string;
};

interface Props {
  despesaId: number;
}

export default function EmpenhoForm({ despesaId }: Props) {
  const { register, handleSubmit, reset } = useForm<FormInput>();
  const dispatch = useDispatch<AppDispatch>();

  const onSubmit = async (data: FormInput) => {
    await dispatch(addEmpenho({ ...data, despesaId }));
    await dispatch(fetchEmpenhos());
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-4 bg-white p-6 rounded shadow">
      <input {...register('numeroEmpenho')} placeholder="Número do Empenho" className="input" required />
      <input {...register('dataEmpenho')} type="date" className="input" required />
      <input {...register('valor', { valueAsNumber: true })} type="number" placeholder="Valor" className="input" required />
      <input {...register('observacao')} placeholder="Observação" className="input" />
      <button type="submit" className="col-span-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Salvar Empenho
      </button>
    </form>
  );
}
