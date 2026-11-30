import { TrendingDownIcon, TrendingUpIcon, WalletIcon } from 'lucide-react'

import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

import type { ResumoFinanceiro } from '../api'
import { formatarMoeda } from '../formatters'

interface Props {
  resumo: ResumoFinanceiro | undefined
  carregando: boolean
}

/** Cards com os totais de receitas, despesas e saldo do período filtrado. */
export function ResumoFinanceiroCards({ resumo, carregando }: Props) {
  const saldoNegativo = (resumo?.saldo ?? 0) < 0

  const cards = [
    {
      id: 'receitas',
      rotulo: 'Receitas do período',
      valor: resumo?.totalReceitas ?? 0,
      icone: TrendingUpIcon,
      classeDestaque: 'bg-status-available text-status-available-foreground',
      classeValor: 'text-foreground',
    },
    {
      id: 'despesas',
      rotulo: 'Despesas do período',
      valor: resumo?.totalDespesas ?? 0,
      icone: TrendingDownIcon,
      classeDestaque: 'bg-status-rented text-status-rented-foreground',
      classeValor: 'text-foreground',
    },
    {
      id: 'saldo',
      rotulo: 'Saldo simplificado',
      valor: resumo?.saldo ?? 0,
      icone: WalletIcon,
      classeDestaque: 'bg-accent text-accent-foreground',
      classeValor: saldoNegativo ? 'text-destructive' : 'text-foreground',
    },
  ]

  return (
    <section aria-label="Totais financeiros do período" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icone = card.icone
        return (
          <div
            key={card.id}
            className="flex items-center justify-between gap-3 rounded-lg border bg-card p-4"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground">{card.rotulo}</p>
              {carregando && !resumo ? (
                <Skeleton className="mt-1.5 h-7 w-28" />
              ) : (
                <p className={cn('mt-1 font-heading text-2xl font-bold tabular-nums', card.classeValor)}>
                  {formatarMoeda(card.valor)}
                </p>
              )}
            </div>
            <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', card.classeDestaque)}>
              <Icone className="size-5" />
            </span>
          </div>
        )
      })}
    </section>
  )
}
