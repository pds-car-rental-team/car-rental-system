import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import { TooltipProvider } from '@/components/ui/tooltip'

import type { Lancamento, ResumoFinanceiro } from '../api'
import { FinanceiroPage } from './FinanceiroPage'

const mockLancamentos: Lancamento[] = [
  {
    id: 1,
    tipo: 'RECEITA',
    categoria: 'LOCACAO',
    descricao: 'Locação #10 — Chevrolet Onix (RTY7U89)',
    valor: 600,
    data: '2026-11-28',
    locacaoId: 10,
    automatico: true,
    criadoEm: '2026-11-28T12:00:00Z',
    atualizadoEm: '2026-11-28T12:00:00Z',
  },
  {
    id: 2,
    tipo: 'DESPESA',
    categoria: 'MANUTENCAO',
    descricao: 'Troca de óleo',
    valor: 250,
    data: '2026-11-27',
    locacaoId: null,
    automatico: false,
    criadoEm: '2026-11-27T12:00:00Z',
    atualizadoEm: '2026-11-27T12:00:00Z',
  },
]

const mockResumo: ResumoFinanceiro = {
  totalReceitas: 600,
  totalDespesas: 250,
  saldo: 350,
}

vi.mock('../api', async (importOriginal) => {
  const original = await importOriginal<typeof import('../api')>()
  return {
    ...original,
    useLancamentos: () => ({
      data: { itens: mockLancamentos, pagina: 0, tamanho: 20, totalItens: 2, totalPaginas: 1 },
      isPending: false,
      error: null,
      refetch: vi.fn(),
    }),
    useResumoFinanceiro: () => ({
      data: mockResumo,
      isPending: false,
    }),
    useExcluirLancamento: () => ({
      mutateAsync: vi.fn(),
      isPending: false,
    }),
  }
})

function renderizar() {
  const queryClient = new QueryClient()
  render(
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <MemoryRouter>
          <FinanceiroPage />
        </MemoryRouter>
      </TooltipProvider>
    </QueryClientProvider>,
  )
}

describe('FinanceiroPage', () => {
  it('exibe os totais do período, a lista e só permite excluir lançamentos manuais', () => {
    renderizar()

    expect(screen.getByRole('heading', { name: 'Financeiro' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Filtrar por período' })).toBeInTheDocument()
    expect(screen.getByLabelText('Filtrar por tipo')).toBeInTheDocument()
    expect(screen.getByText('Receitas do período')).toBeInTheDocument()
    expect(screen.getByText('Despesas do período')).toBeInTheDocument()
    expect(screen.getByText('Saldo simplificado')).toBeInTheDocument()

    expect(screen.getByText('Locação #10 — Chevrolet Onix (RTY7U89)')).toBeInTheDocument()
    expect(screen.getByText('Automático')).toBeInTheDocument()
    expect(screen.getByText('Troca de óleo')).toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Excluir Troca de óleo' })).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Excluir Locação #10 — Chevrolet Onix (RTY7U89)' }),
    ).not.toBeInTheDocument()
  })
})
