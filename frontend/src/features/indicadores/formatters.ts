const MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const formatadorMoedaCompacta = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  notation: 'compact',
  maximumFractionDigits: 1,
})

const formatadorPercentual = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export function formatarMoeda(valor: number) {
  return formatadorMoeda.format(valor)
}

export function formatarMoedaCompacta(valor: number) {
  return formatadorMoedaCompacta.format(valor)
}

export function formatarPercentual(valor: number) {
  return `${formatadorPercentual.format(valor)}%`
}

/** "2026-11" -> "nov/26" */
export function formatarMesCurto(anoMes: string) {
  const [ano, mes] = anoMes.split('-')
  const indice = Number(mes) - 1
  if (!ano || Number.isNaN(indice) || indice < 0 || indice > 11) return anoMes
  return `${MESES_CURTOS[indice]}/${ano.slice(-2)}`
}

/** Retorna { dataInicio, dataFim } correspondentes ao mês atual em formato YYYY-MM-DD. */
export function periodoMesAtual(referencia = new Date()) {
  const ano = referencia.getFullYear()
  const mes = String(referencia.getMonth() + 1).padStart(2, '0')
  const dia = String(referencia.getDate()).padStart(2, '0')
  return {
    dataInicio: `${ano}-${mes}-01`,
    dataFim: `${ano}-${mes}-${dia}`,
  }
}
