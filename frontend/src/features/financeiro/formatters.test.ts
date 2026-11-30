import { describe, expect, it } from 'vitest'

import { CATEGORIAS_POR_TIPO, converterValorMonetario, formatarData, formatarMoeda } from './formatters'

describe('financeiro/formatters', () => {
  it('formata valores em reais', () => {
    expect(formatarMoeda(1250.5)).toContain('1.250,50')
    expect(formatarMoeda(-300)).toContain('300,00')
  })

  it('formata data ISO para dd/mm/aaaa', () => {
    expect(formatarData('2026-11-30')).toBe('30/11/2026')
  })

  it('converte valores monetários com vírgula ou ponto', () => {
    expect(converterValorMonetario('280,50')).toBe(280.5)
    expect(converterValorMonetario('1.250,00')).toBe(1250)
    expect(converterValorMonetario('99.90')).toBe(99.9)
    expect(converterValorMonetario('abc')).toBeNaN()
    expect(converterValorMonetario('10,123')).toBeNaN()
  })

  it('separa categorias de receita e despesa sem interseção', () => {
    const receitas = new Set(CATEGORIAS_POR_TIPO.RECEITA)
    for (const despesa of CATEGORIAS_POR_TIPO.DESPESA) {
      expect(receitas.has(despesa)).toBe(false)
    }
  })
})
