import { describe, expect, it } from 'vitest'

import { formatarMesCurto, formatarMoeda, formatarPercentual, periodoMesAtual } from './formatters'

describe('indicadores/formatters', () => {
  it('formata mês ISO para rótulo curto em pt-BR', () => {
    expect(formatarMesCurto('2026-06')).toBe('jun/26')
    expect(formatarMesCurto('2026-11')).toBe('nov/26')
  })

  it('formata percentual com vírgula decimal', () => {
    expect(formatarPercentual(33.3)).toBe('33,3%')
    expect(formatarPercentual(0)).toBe('0,0%')
  })

  it('formata moeda em reais', () => {
    expect(formatarMoeda(5400)).toContain('5.400,00')
  })

  it('calcula período do mês atual corretamente', () => {
    expect(periodoMesAtual(new Date(2026, 10, 30))).toEqual({
      dataInicio: '2026-11-01',
      dataFim: '2026-11-30',
    })
  })
})
