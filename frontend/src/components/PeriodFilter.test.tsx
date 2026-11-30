import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { PeriodFilter } from './PeriodFilter'

describe('PeriodFilter', () => {
  it('exibe resumo compacto do período e permite aplicar atalho ou limpar', async () => {
    const aoMudar = vi.fn()
    const usuario = userEvent.setup()

    render(<PeriodFilter dataInicio="2026-11-01" dataFim="2026-11-30" aoMudar={aoMudar} />)

    const botao = screen.getByRole('button', { name: 'Filtrar por período' })
    expect(botao).toHaveTextContent('01/11 – 30/11')

    await usuario.click(botao)
    expect(screen.getByLabelText('Data inicial')).toHaveValue('2026-11-01')
    expect(screen.getByLabelText('Data final')).toHaveValue('2026-11-30')

    await usuario.click(screen.getByRole('button', { name: 'Todos os períodos' }))
    expect(aoMudar).toHaveBeenCalledWith({ dataInicio: '', dataFim: '' })
  })

  it('mostra "Todos os períodos" quando não há datas selecionadas', () => {
    render(<PeriodFilter dataInicio="" dataFim="" aoMudar={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Filtrar por período' })).toHaveTextContent('Todos os períodos')
  })
})
