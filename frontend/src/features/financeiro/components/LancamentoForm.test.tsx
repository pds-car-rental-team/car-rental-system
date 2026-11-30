import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/lib/http'

import { LancamentoForm } from './LancamentoForm'

function renderizar(onSubmit = vi.fn().mockResolvedValue(undefined)) {
  render(<LancamentoForm onSubmit={onSubmit} onCancel={vi.fn()} />)
  return onSubmit
}

describe('LancamentoForm', () => {
  it('exibe erros de validação e não envia quando os campos obrigatórios estão vazios', async () => {
    const onSubmit = renderizar()

    await userEvent.setup().click(screen.getByRole('button', { name: 'Registrar lançamento' }))

    expect(await screen.findByText('Informe a categoria.')).toBeInTheDocument()
    expect(screen.getByText('Informe a descrição.')).toBeInTheDocument()
    expect(screen.getByText('Informe o valor.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('filtra categorias conforme o tipo selecionado e envia os valores', async () => {
    const onSubmit = renderizar()
    const usuario = userEvent.setup()

    await usuario.click(screen.getByLabelText('Tipo'))
    await usuario.click(await screen.findByRole('option', { name: 'Receita' }))

    await usuario.click(screen.getByLabelText('Categoria'))
    expect(await screen.findByRole('option', { name: 'Multa' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Manutenção' })).not.toBeInTheDocument()
    await usuario.click(screen.getByRole('option', { name: 'Multa' }))

    await usuario.type(screen.getByLabelText('Descrição'), 'Multa por atraso na devolução')
    await usuario.type(screen.getByLabelText('Valor (R$)'), '150,00')

    const campoData = screen.getByLabelText('Data')
    await usuario.clear(campoData)
    await usuario.type(campoData, '2026-11-30')

    await usuario.click(screen.getByRole('button', { name: 'Registrar lançamento' }))

    expect(onSubmit).toHaveBeenCalledWith({
      tipo: 'RECEITA',
      categoria: 'MULTA',
      descricao: 'Multa por atraso na devolução',
      valor: '150,00',
      data: '2026-11-30',
    })
  })

  it('rejeita valor zero', async () => {
    const onSubmit = renderizar()
    const usuario = userEvent.setup()

    await usuario.type(screen.getByLabelText('Valor (R$)'), '0')
    await usuario.click(screen.getByRole('button', { name: 'Registrar lançamento' }))

    expect(await screen.findByText('O valor deve ser maior que zero.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('mostra erro geral vindo da API', async () => {
    const mensagem = 'A categoria selecionada não corresponde ao tipo do lançamento.'
    renderizar(vi.fn().mockRejectedValue(new ApiError(400, mensagem)))
    const usuario = userEvent.setup()

    await usuario.click(screen.getByLabelText('Categoria'))
    await usuario.click(await screen.findByRole('option', { name: 'Manutenção' }))
    await usuario.type(screen.getByLabelText('Descrição'), 'Revisão')
    await usuario.type(screen.getByLabelText('Valor (R$)'), '200,00')
    await usuario.click(screen.getByRole('button', { name: 'Registrar lançamento' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(mensagem)
  })
})
