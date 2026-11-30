import { Skeleton } from '@/components/ui/skeleton'

import type { SerieMensalItem } from '../api'
import { formatarMesCurto, formatarMoeda, formatarMoedaCompacta } from '../formatters'

interface Props {
  serie: SerieMensalItem[] | undefined
  carregando: boolean
}

/** Gráfico de barras comparativo de receitas × despesas nos últimos 6 meses. */
export function GraficoReceitasDespesas({ serie, carregando }: Props) {
  const itens = serie ?? []
  const maiorValor = Math.max(
    0,
    ...itens.flatMap((item) => [item.receitas, item.despesas]),
  )
  const semMovimento = !carregando && itens.length > 0 && maiorValor === 0

  return (
    <section
      aria-label="Gráfico de receitas e despesas dos últimos 6 meses"
      className="flex min-h-0 flex-1 flex-col rounded-lg border bg-card p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-base font-bold tracking-[-0.01em]">
            Receitas × Despesas (últimos 6 meses)
          </h2>
          <p className="text-xs text-muted-foreground">
            Comparativo mensal considerando a data final do período selecionado
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-status-available-foreground" aria-hidden="true" />
            Receitas
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-primary" aria-hidden="true" />
            Despesas
          </span>
        </div>
      </div>

      {carregando && !serie ? (
        <div className="mt-6 grid flex-1 grid-cols-6 items-end gap-4">
          {Array.from({ length: 6 }).map((_, indice) => (
            <div key={indice} className="flex h-44 items-end justify-center gap-2">
              <Skeleton className="h-28 w-7" />
              <Skeleton className="h-20 w-7" />
            </div>
          ))}
        </div>
      ) : semMovimento ? (
        <div className="flex flex-1 items-center justify-center py-12 text-sm text-muted-foreground">
          Nenhuma movimentação financeira registrada nos últimos 6 meses.
        </div>
      ) : (
        <div className="mt-6 flex min-h-48 flex-1 flex-col justify-end">
          <div className="grid flex-1 grid-cols-6 items-end gap-3 border-b pb-3 sm:gap-6">
            {itens.map((item) => {
              const alturaReceita = maiorValor > 0 ? Math.round((item.receitas / maiorValor) * 100) : 0
              const alturaDespesa = maiorValor > 0 ? Math.round((item.despesas / maiorValor) * 100) : 0
              const rotuloMes = formatarMesCurto(item.mes)

              return (
                <div key={item.mes} className="flex h-full flex-col items-center justify-end gap-1.5">
                  <div className="flex h-44 w-full items-end justify-center gap-1.5 sm:gap-2">
                    <div className="flex h-full flex-col items-center justify-end gap-1">
                      {item.receitas > 0 && (
                        <span className="hidden text-[0.6875rem] tabular-nums text-muted-foreground sm:inline">
                          {formatarMoedaCompacta(item.receitas)}
                        </span>
                      )}
                      <div
                        role="img"
                        aria-label={`Receitas em ${rotuloMes}: ${formatarMoeda(item.receitas)}`}
                        title={`Receitas (${rotuloMes}): ${formatarMoeda(item.receitas)}`}
                        style={{ height: `${Math.max(alturaReceita, item.receitas > 0 ? 4 : 0)}%` }}
                        className="w-5 rounded-t-md bg-status-available-foreground transition-all sm:w-8"
                      />
                    </div>

                    <div className="flex h-full flex-col items-center justify-end gap-1">
                      {item.despesas > 0 && (
                        <span className="hidden text-[0.6875rem] tabular-nums text-muted-foreground sm:inline">
                          {formatarMoedaCompacta(item.despesas)}
                        </span>
                      )}
                      <div
                        role="img"
                        aria-label={`Despesas em ${rotuloMes}: ${formatarMoeda(item.despesas)}`}
                        title={`Despesas (${rotuloMes}): ${formatarMoeda(item.despesas)}`}
                        style={{ height: `${Math.max(alturaDespesa, item.despesas > 0 ? 4 : 0)}%` }}
                        className="w-5 rounded-t-md bg-primary transition-all sm:w-8"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-2 grid grid-cols-6 gap-3 text-center text-xs font-medium text-muted-foreground sm:gap-6">
            {itens.map((item) => (
              <span key={item.mes} className="tabular-nums">
                {formatarMesCurto(item.mes)}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
