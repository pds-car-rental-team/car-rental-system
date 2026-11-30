import { cn } from '@/lib/utils'

import type { TipoLancamento } from '../api'
import { ROTULO_TIPO } from '../formatters'

const ESTILO_TIPO: Record<TipoLancamento, string> = {
  RECEITA: 'bg-status-available text-status-available-foreground',
  DESPESA: 'bg-status-rented text-status-rented-foreground',
}

interface Props {
  tipo: TipoLancamento
}

export function TipoLancamentoBadge({ tipo }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        ESTILO_TIPO[tipo],
      )}
    >
      {ROTULO_TIPO[tipo]}
    </span>
  )
}
