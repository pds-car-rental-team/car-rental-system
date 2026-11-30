import { PlusIcon } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { toast } from 'sonner'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { DataTable, type Coluna } from '@/components/DataTable'
import { FilterSelect } from '@/components/FilterSelect'
import { PageHeader } from '@/components/PageHeader'
import { Pagination } from '@/components/Pagination'
import { PeriodFilter } from '@/components/PeriodFilter'
import { BotaoExcluir } from '@/components/RowActions'
import { Button } from '@/components/ui/button'
import { mensagemDeErro } from '@/lib/http'

import {
  useExcluirLancamento,
  useLancamentos,
  useResumoFinanceiro,
  type Lancamento,
  type TipoLancamento,
} from '../api'
import { ResumoFinanceiroCards } from '../components/ResumoFinanceiroCards'
import { TipoLancamentoBadge } from '../components/TipoLancamentoBadge'
import { formatarData, formatarMoeda, ROTULO_CATEGORIA, ROTULO_TIPO } from '../formatters'

// O formulário só é baixado quando o usuário abre o modal pela primeira vez.
const LancamentoFormModal = lazy(() => import('../components/LancamentoFormModal'))

const OPCOES_TIPO = (Object.keys(ROTULO_TIPO) as TipoLancamento[]).map((valor) => ({
  valor,
  rotulo: ROTULO_TIPO[valor],
}))

const COLUNAS: Coluna<Lancamento>[] = [
  { cabecalho: 'Data', celula: (l) => formatarData(l.data), numerica: true, largura: 'w-32' },
  {
    cabecalho: 'Descrição',
    celula: (l) => (
      <div className="flex items-center gap-2">
        <span className="truncate">{l.descricao}</span>
        {l.automatico && (
          <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[0.6875rem] font-medium text-accent-foreground">
            Automático
          </span>
        )}
      </div>
    ),
    principal: true,
  },
  { cabecalho: 'Categoria', celula: (l) => ROTULO_CATEGORIA[l.categoria], largura: 'w-40' },
  { cabecalho: 'Tipo', celula: (l) => <TipoLancamentoBadge tipo={l.tipo} />, largura: 'w-28' },
  {
    cabecalho: 'Valor',
    celula: (l) => (
      <span className={l.tipo === 'DESPESA' ? 'text-muted-foreground' : 'font-semibold'}>
        {l.tipo === 'DESPESA' ? `− ${formatarMoeda(l.valor)}` : formatarMoeda(l.valor)}
      </span>
    ),
    numerica: true,
    largura: 'w-36',
  },
]

interface ModalFormulario {
  sessao: number
  aberto: boolean
}

function mensagemListaVazia(possuiFiltro: boolean) {
  return possuiFiltro
    ? 'Nenhum lançamento encontrado para os filtros selecionados.'
    : 'Nenhum lançamento financeiro registrado ainda.'
}

export function FinanceiroPage() {
  const [tipo, setTipo] = useState<TipoLancamento | undefined>(undefined)
  const [dataInicio, setDataInicio] = useState('')
  const [dataFim, setDataFim] = useState('')
  const [pagina, setPagina] = useState(0)
  const [modal, setModal] = useState<ModalFormulario | null>(null)
  const [paraExcluir, setParaExcluir] = useState<Lancamento | null>(null)

  const periodoInvalido = Boolean(dataInicio && dataFim && dataFim < dataInicio)

  const filtroBase = {
    tipo,
    dataInicio: dataInicio || undefined,
    dataFim: dataFim || undefined,
  }

  const { data, isPending, error, refetch } = useLancamentos({ ...filtroBase, pagina }, !periodoInvalido)
  const { data: resumo, isPending: carregandoResumo } = useResumoFinanceiro(filtroBase, !periodoInvalido)
  const excluir = useExcluirLancamento()

  function abrirModal() {
    setModal((atual) => ({ sessao: (atual?.sessao ?? 0) + 1, aberto: true }))
  }

  async function confirmarExclusao() {
    if (!paraExcluir) return
    try {
      await excluir.mutateAsync(paraExcluir.id)
      toast.success('Lançamento excluído.')
      setParaExcluir(null)
    } catch (erro) {
      toast.error(mensagemDeErro(erro))
    }
  }

  const possuiFiltro = Boolean(tipo || dataInicio || dataFim)
  const contagem =
    data && `${data.totalItens} ${possuiFiltro ? 'encontrados' : 'registrados'}`.replace(/^1 (\w+)s$/, '1 $1')

  return (
    <>
      <PageHeader titulo="Financeiro" contagem={contagem}>
        <PeriodFilter
          dataInicio={dataInicio}
          dataFim={dataFim}
          aoMudar={(periodo) => {
            setDataInicio(periodo.dataInicio)
            setDataFim(periodo.dataFim)
            setPagina(0)
          }}
        />
        <FilterSelect<TipoLancamento>
          rotulo="Filtrar por tipo"
          rotuloTodos="Todos os tipos"
          opcoes={OPCOES_TIPO}
          valor={tipo}
          aoMudar={(novoTipo) => {
            setTipo(novoTipo)
            setPagina(0)
          }}
        />
        <Button onClick={abrirModal}>
          <PlusIcon /> Novo lançamento
        </Button>
      </PageHeader>

      {periodoInvalido && (
        <p role="alert" className="text-sm font-medium text-destructive">
          A data final não pode ser anterior à data inicial.
        </p>
      )}

      <ResumoFinanceiroCards resumo={resumo} carregando={carregandoResumo} />

      <DataTable
        colunas={COLUNAS}
        dados={periodoInvalido ? [] : data?.itens}
        chave={(lancamento) => lancamento.id}
        carregando={!periodoInvalido && isPending}
        erro={periodoInvalido ? null : error}
        aoTentarNovamente={() => refetch()}
        vazio={mensagemListaVazia(possuiFiltro)}
        acoes={(lancamento) =>
          !lancamento.automatico ? (
            <BotaoExcluir
              rotulo={`Excluir ${lancamento.descricao}`}
              onClick={() => setParaExcluir(lancamento)}
            />
          ) : null
        }
      />

      {!periodoInvalido && data && (
        <Pagination pagina={data.pagina} totalPaginas={data.totalPaginas} aoMudar={setPagina} />
      )}

      {modal && (
        <Suspense fallback={null}>
          <LancamentoFormModal
            key={modal.sessao}
            aberto={modal.aberto}
            aoFechar={() => setModal((atual) => atual && { ...atual, aberto: false })}
          />
        </Suspense>
      )}

      <ConfirmDialog
        aberto={!!paraExcluir}
        aoFechar={() => setParaExcluir(null)}
        titulo="Excluir lançamento?"
        rotuloConfirmar="Excluir"
        aoConfirmar={confirmarExclusao}
      >
        {paraExcluir && (
          <>
            O lançamento <strong>{paraExcluir.descricao}</strong> ({formatarMoeda(paraExcluir.valor)}) será removido
            permanentemente. Esta ação não pode ser desfeita.
          </>
        )}
      </ConfirmDialog>
    </>
  )
}
