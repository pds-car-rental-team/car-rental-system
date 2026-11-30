import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import type { Indicadores } from '../api'
import { PainelPage } from './PainelPage'

const mockIndicadores: Indicadores = {
  dataInicio: '2026-11-01',
  dataFim: '2026-11-30',
  frota: {
    total: 12,
    disponiveis: 7,
    alugados: 3,
    emManutencao: 2,
    taxaOcupacao: 25.0,
  },
  locacoes: {
    abertas: 3,
    atrasadas: 1,
    finalizadasNoPeriodo: 7,
    registradasNoPeriodo: 10,
  },
  financeiro: {
    receitas: 5400,
    despesas: 1800,
    saldo: 3600,
  },
  receitasDespesasMensais: [
    { mes: '2026-06', receitas: 2000, despesas: 1000 },
    { mes: '2026-07', receitas: 2500, despesas: 1100 },
    { mes: '2026-08', receitas: 2800, despesas: 1200 },
    { mes: '2026-09', receitas: 3100, despesas: 1400 },
    { mes: '2026-10', receitas: 4000, despesas: 1500 },
    { mes: '2026-11', receitas: 5400, despesas: 1800 },
  ],
}

vi.mock('../api', async (importOriginal) => {
  const original = await importOriginal<typeof import('../api')>()
  return {
    ...original,
    useIndicadores: () => ({
      data: mockIndicadores,
      isPending: false,
      error: null,
      refetch: vi.fn(),
    }),
  }
})

function renderizar() {
  const queryClient = new QueryClient()
  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <PainelPage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('PainelPage', () => {
  it('exibe os cards de frota, locações, financeiro e o gráfico de 6 meses', () => {
    renderizar()

    expect(screen.getByRole('heading', { name: 'Painel' })).toBeInTheDocument()
    expect(screen.getByText('25,0%')).toBeInTheDocument()
    expect(screen.getByText('3 alugados de 12 veículos')).toBeInTheDocument()
    expect(screen.getByText('1 atrasada')).toBeInTheDocument()
    expect(screen.getByText('Receitas × Despesas (últimos 6 meses)')).toBeInTheDocument()
    expect(screen.getByText('jun/26')).toBeInTheDocument()
    expect(screen.getByText('nov/26')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Filtrar por período' })).toHaveTextContent('Todos os períodos')
  })
})
