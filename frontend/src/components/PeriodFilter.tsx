import { CalendarIcon, ChevronDownIcon } from 'lucide-react'
import { Popover as PopoverPrimitive } from 'radix-ui'
import { useId, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface Periodo {
  dataInicio: string
  dataFim: string
}

interface Props {
  dataInicio: string
  dataFim: string
  aoMudar: (periodo: Periodo) => void
  /** Permite limpar o período para exibir todos os registros. Padrão: `true`. */
  permitirLimpar?: boolean
  /** Rótulo acessível do botão de filtro. */
  rotulo?: string
}

function dataIso(data: Date) {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

function formatarCurta(iso: string, incluirAno: boolean) {
  const [ano, mes, dia] = iso.split('-')
  if (!ano || !mes || !dia) return iso
  return incluirAno ? `${dia}/${mes}/${ano.slice(-2)}` : `${dia}/${mes}`
}

function resumirPeriodo(dataInicio: string, dataFim: string) {
  if (!dataInicio && !dataFim) return 'Todos os períodos'
  const anoAtual = String(new Date().getFullYear())
  const anoInicio = dataInicio.slice(0, 4)
  const anoFim = dataFim.slice(0, 4)
  const incluirAno =
    (Boolean(anoInicio) && anoInicio !== anoAtual) ||
    (Boolean(anoFim) && anoFim !== anoAtual) ||
    (Boolean(anoInicio) && Boolean(anoFim) && anoInicio !== anoFim)

  if (dataInicio && dataFim) {
    return `${formatarCurta(dataInicio, incluirAno)} – ${formatarCurta(dataFim, incluirAno)}`
  }
  if (dataInicio) {
    return `A partir de ${formatarCurta(dataInicio, incluirAno)}`
  }
  return `Até ${formatarCurta(dataFim, incluirAno)}`
}

function atalhosPeriodo(): { rotulo: string; periodo: Periodo }[] {
  const hoje = new Date()
  const fim = dataIso(hoje)

  const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1)
  const ultimos30 = new Date(hoje)
  ultimos30.setDate(hoje.getDate() - 29)
  const ultimos90 = new Date(hoje)
  ultimos90.setDate(hoje.getDate() - 89)

  return [
    { rotulo: 'Este mês', periodo: { dataInicio: dataIso(inicioMes), dataFim: fim } },
    { rotulo: 'Últimos 30 dias', periodo: { dataInicio: dataIso(ultimos30), dataFim: fim } },
    { rotulo: 'Últimos 90 dias', periodo: { dataInicio: dataIso(ultimos90), dataFim: fim } },
  ]
}

/**
 * Filtro compacto de período com botão único e popover contendo atalhos rápidos e datas personalizadas.
 * Fica no `PageHeader`, ao lado dos demais filtros da tela.
 */
export function PeriodFilter({
  dataInicio,
  dataFim,
  aoMudar,
  permitirLimpar = true,
  rotulo = 'Filtrar por período',
}: Props) {
  const [aberto, setAberto] = useState(false)
  const idInicio = useId()
  const idFim = useId()

  const ativo = Boolean(dataInicio || dataFim)
  const invalido = Boolean(dataInicio && dataFim && dataFim < dataInicio)
  const atalhos = atalhosPeriodo()

  function aplicarAtalho(periodo: Periodo) {
    aoMudar(periodo)
    setAberto(false)
  }

  return (
    <PopoverPrimitive.Root open={aberto} onOpenChange={setAberto}>
      <PopoverPrimitive.Trigger asChild>
        <Button
          type="button"
          variant="outline"
          aria-label={rotulo}
          className={cn(
            'justify-between gap-2.5 bg-card font-normal tabular-nums',
            invalido && 'border-destructive text-destructive',
          )}
        >
          <span className="flex items-center gap-2">
            <CalendarIcon className="size-4 text-muted-foreground" />
            <span>{resumirPeriodo(dataInicio, dataFim)}</span>
          </span>
          <ChevronDownIcon className="size-4 text-muted-foreground" />
        </Button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="end"
          sideOffset={6}
          className="z-50 w-80 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-1.5">
              {permitirLimpar && (
                <button
                  type="button"
                  onClick={() => aplicarAtalho({ dataInicio: '', dataFim: '' })}
                  className={cn(
                    'rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
                    !ativo
                      ? 'border-primary bg-accent text-accent-foreground'
                      : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  Todos os períodos
                </button>
              )}
              {atalhos.map((atalho) => {
                const selecionado =
                  dataInicio === atalho.periodo.dataInicio && dataFim === atalho.periodo.dataFim
                return (
                  <button
                    key={atalho.rotulo}
                    type="button"
                    onClick={() => aplicarAtalho(atalho.periodo)}
                    className={cn(
                      'rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
                      selecionado
                        ? 'border-primary bg-accent text-accent-foreground'
                        : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
                    )}
                  >
                    {atalho.rotulo}
                  </button>
                )
              })}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel htmlFor={idInicio}>Data inicial</FieldLabel>
                <Input
                  id={idInicio}
                  type="date"
                  value={dataInicio}
                  onChange={(e) => aoMudar({ dataInicio: e.target.value, dataFim })}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor={idFim}>Data final</FieldLabel>
                <Input
                  id={idFim}
                  type="date"
                  value={dataFim}
                  onChange={(e) => aoMudar({ dataInicio, dataFim: e.target.value })}
                />
              </Field>
            </div>

            {invalido && (
              <p role="alert" className="text-xs font-medium text-destructive">
                A data final não pode ser anterior à data inicial.
              </p>
            )}
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
