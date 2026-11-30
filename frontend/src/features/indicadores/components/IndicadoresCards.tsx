import {
  AlertTriangleIcon,
  CarIcon,
  CheckCircle2Icon,
  KeyRoundIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  WalletIcon,
} from 'lucide-react'

import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

import type { Indicadores } from '../api'
import { formatarMoeda, formatarPercentual } from '../formatters'

interface Props {
  indicadores: Indicadores | undefined
  carregando: boolean
}

/** Cards de indicadores operacionais (frota e locações) e financeiros do período. */
export function IndicadoresCards({ indicadores, carregando }: Props) {
  const carregandoInicial = carregando && !indicadores
  const frota = indicadores?.frota
  const locacoes = indicadores?.locacoes
  const financeiro = indicadores?.financeiro
  const saldoNegativo = (financeiro?.saldo ?? 0) < 0

  return (
    <div className="flex flex-col gap-3">
      <section aria-label="Indicadores de frota e locações" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="flex items-start justify-between gap-3 rounded-lg border bg-card p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Taxa de ocupação</p>
            {carregandoInicial ? (
              <Skeleton className="mt-1.5 h-7 w-16" />
            ) : (
              <>
                <p className="mt-1 font-heading text-2xl font-bold tabular-nums">
                  {formatarPercentual(frota?.taxaOcupacao ?? 0)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {frota?.alugados ?? 0} alugados de {frota?.total ?? 0} veículos
                </p>
              </>
            )}
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-status-rented text-status-rented-foreground">
            <KeyRoundIcon className="size-5" />
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 rounded-lg border bg-card p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Veículos disponíveis</p>
            {carregandoInicial ? (
              <Skeleton className="mt-1.5 h-7 w-12" />
            ) : (
              <>
                <p className="mt-1 font-heading text-2xl font-bold tabular-nums">{frota?.disponiveis ?? 0}</p>
                <p className="mt-1 text-xs text-muted-foreground">{frota?.emManutencao ?? 0} em manutenção</p>
              </>
            )}
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-status-available text-status-available-foreground">
            <CarIcon className="size-5" />
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 rounded-lg border bg-card p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Locações abertas</p>
            {carregandoInicial ? (
              <Skeleton className="mt-1.5 h-7 w-12" />
            ) : (
              <>
                <p className="mt-1 font-heading text-2xl font-bold tabular-nums">{locacoes?.abertas ?? 0}</p>
                <p
                  className={cn(
                    'mt-1 text-xs',
                    (locacoes?.atrasadas ?? 0) > 0 ? 'font-medium text-destructive' : 'text-muted-foreground',
                  )}
                >
                  {locacoes?.atrasadas ?? 0}{' '}
                  {(locacoes?.atrasadas ?? 0) === 1 ? 'atrasada' : 'atrasadas'}
                </p>
              </>
            )}
          </div>
          <span
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-lg',
              (locacoes?.atrasadas ?? 0) > 0
                ? 'bg-destructive/10 text-destructive'
                : 'bg-accent text-accent-foreground',
            )}
          >
            <AlertTriangleIcon className="size-5" />
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 rounded-lg border bg-card p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Devoluções no período</p>
            {carregandoInicial ? (
              <Skeleton className="mt-1.5 h-7 w-12" />
            ) : (
              <>
                <p className="mt-1 font-heading text-2xl font-bold tabular-nums">
                  {locacoes?.finalizadasNoPeriodo ?? 0}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {locacoes?.registradasNoPeriodo ?? 0} retiradas no período
                </p>
              </>
            )}
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-status-maintenance text-status-maintenance-foreground">
            <CheckCircle2Icon className="size-5" />
          </span>
        </div>
      </section>

      <section aria-label="Indicadores financeiros do período" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center justify-between gap-3 rounded-lg border bg-card p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Receitas no período</p>
            {carregandoInicial ? (
              <Skeleton className="mt-1.5 h-7 w-28" />
            ) : (
              <p className="mt-1 font-heading text-2xl font-bold tabular-nums">
                {formatarMoeda(financeiro?.receitas ?? 0)}
              </p>
            )}
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-status-available text-status-available-foreground">
            <TrendingUpIcon className="size-5" />
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-lg border bg-card p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Despesas no período</p>
            {carregandoInicial ? (
              <Skeleton className="mt-1.5 h-7 w-28" />
            ) : (
              <p className="mt-1 font-heading text-2xl font-bold tabular-nums">
                {formatarMoeda(financeiro?.despesas ?? 0)}
              </p>
            )}
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-status-rented text-status-rented-foreground">
            <TrendingDownIcon className="size-5" />
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-lg border bg-card p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Saldo do período</p>
            {carregandoInicial ? (
              <Skeleton className="mt-1.5 h-7 w-28" />
            ) : (
              <p
                className={cn(
                  'mt-1 font-heading text-2xl font-bold tabular-nums',
                  saldoNegativo && 'text-destructive',
                )}
              >
                {formatarMoeda(financeiro?.saldo ?? 0)}
              </p>
            )}
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <WalletIcon className="size-5" />
          </span>
        </div>
      </section>
    </div>
  )
}
