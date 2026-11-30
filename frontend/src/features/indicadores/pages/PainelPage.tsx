import { useState } from 'react'

import { PageHeader } from '@/components/PageHeader'
import { PeriodFilter } from '@/components/PeriodFilter'
import { Button } from '@/components/ui/button'
import { mensagemDeErro } from '@/lib/http'

import { useIndicadores } from '../api'
import { GraficoReceitasDespesas } from '../components/GraficoReceitasDespesas'
import { IndicadoresCards } from '../components/IndicadoresCards'

export function PainelPage() {
  const [dataInicio, setDataInicio] = useState('')
  const [dataFim, setDataFim] = useState('')

  const periodoInvalido = Boolean(dataInicio && dataFim && dataFim < dataInicio)

  const { data, isPending, error, refetch } = useIndicadores(
    {
      dataInicio: dataInicio || undefined,
      dataFim: dataFim || undefined,
    },
    !periodoInvalido,
  )

  return (
    <>
      <PageHeader titulo="Painel">
        <PeriodFilter
          dataInicio={dataInicio}
          dataFim={dataFim}
          aoMudar={(periodo) => {
            setDataInicio(periodo.dataInicio)
            setDataFim(periodo.dataFim)
          }}
        />
      </PageHeader>

      {periodoInvalido && (
        <p role="alert" className="text-sm font-medium text-destructive">
          A data final não pode ser anterior à data inicial.
        </p>
      )}

      {!periodoInvalido && error ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-3 rounded-lg border bg-card p-8 text-center"
        >
          <p className="font-medium text-destructive">{mensagemDeErro(error)}</p>
          <Button variant="outline" onClick={() => refetch()}>
            Tentar novamente
          </Button>
        </div>
      ) : (
        <>
          <IndicadoresCards indicadores={data} carregando={!periodoInvalido && isPending} />
          <GraficoReceitasDespesas
            serie={data?.receitasDespesasMensais}
            carregando={!periodoInvalido && isPending}
          />
        </>
      )}
    </>
  )
}
