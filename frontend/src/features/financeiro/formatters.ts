import type { CategoriaLancamento, TipoLancamento } from './api'

export const ROTULO_TIPO: Record<TipoLancamento, string> = {
  RECEITA: 'Receita',
  DESPESA: 'Despesa',
}

export const ROTULO_CATEGORIA: Record<CategoriaLancamento, string> = {
  LOCACAO: 'Locação',
  MULTA: 'Multa',
  OUTRAS_RECEITAS: 'Outras receitas',
  MANUTENCAO: 'Manutenção',
  SEGURO: 'Seguro',
  COMBUSTIVEL: 'Combustível',
  LIMPEZA: 'Limpeza',
  IMPOSTO: 'Imposto',
  OUTRAS_DESPESAS: 'Outras despesas',
}

export const CATEGORIAS_POR_TIPO: Record<TipoLancamento, CategoriaLancamento[]> = {
  RECEITA: ['LOCACAO', 'MULTA', 'OUTRAS_RECEITAS'],
  DESPESA: ['MANUTENCAO', 'SEGURO', 'COMBUSTIVEL', 'LIMPEZA', 'IMPOSTO', 'OUTRAS_DESPESAS'],
}

const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatarMoeda(valor: number) {
  return formatadorMoeda.format(valor)
}

/** "2026-11-30" -> "30/11/2026" */
export function formatarData(dataIso: string) {
  const [ano, mes, dia] = dataIso.split('-')
  if (!ano || !mes || !dia) return dataIso
  return `${dia}/${mes}/${ano}`
}

/** Retorna a data local no formato YYYY-MM-DD (para campos `<input type="date">`). */
export function dataLocalIso(data = new Date()) {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

/** Converte texto monetário em pt-BR ("1.250,50" ou "280.50") para número; retorna NaN se inválido. */
export function converterValorMonetario(texto: string) {
  const limpo = texto.trim()
  if (!limpo) return Number.NaN
  if (/^\d+(\.\d{1,2})?$/.test(limpo)) {
    return Number(limpo)
  }
  if (/^\d{1,3}(\.\d{3})*(,\d{1,2})?$|^\d+(,\d{1,2})?$/.test(limpo)) {
    return Number(limpo.replace(/\./g, '').replace(',', '.'))
  }
  return Number.NaN
}
