import { toast } from 'sonner'

import { FormModal } from '@/components/FormModal'

import { useRegistrarLancamento } from '../api'
import { LancamentoForm } from './LancamentoForm'

interface Props {
  aberto: boolean
  aoFechar: () => void
}

/** Modal de registro manual de receita ou despesa. Carregado sob demanda pela listagem (`lazy`). */
export default function LancamentoFormModal({ aberto, aoFechar }: Props) {
  const registrar = useRegistrarLancamento()

  return (
    <FormModal
      aberto={aberto}
      aoFechar={aoFechar}
      titulo="Novo lançamento"
      descricao="Registre uma receita ou despesa manual da locadora."
    >
      <LancamentoForm
        onCancel={aoFechar}
        onSubmit={async (valores) => {
          await registrar.mutateAsync(valores)
          toast.success('Lançamento registrado.')
          aoFechar()
        }}
      />
    </FormModal>
  )
}
