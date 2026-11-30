import { z } from 'zod'

import { CATEGORIAS_POR_TIPO, converterValorMonetario } from './formatters'

export const lancamentoSchema = z
  .object({
    tipo: z.enum(['RECEITA', 'DESPESA'], { message: 'Informe o tipo do lançamento.' }),
    categoria: z.string().min(1, 'Informe a categoria.'),
    descricao: z
      .string()
      .trim()
      .min(1, 'Informe a descrição.')
      .max(200, 'A descrição deve ter no máximo 200 caracteres.'),
    valor: z
      .string()
      .trim()
      .min(1, 'Informe o valor.')
      .refine((v) => {
        const numero = converterValorMonetario(v)
        return Number.isFinite(numero) && numero > 0
      }, 'O valor deve ser maior que zero.'),
    data: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe a data.'),
  })
  .superRefine((dados, ctx) => {
    const permitidas = CATEGORIAS_POR_TIPO[dados.tipo] as readonly string[]
    if (dados.categoria && !permitidas.includes(dados.categoria)) {
      ctx.addIssue({
        code: 'custom',
        path: ['categoria'],
        message: 'A categoria selecionada não corresponde ao tipo do lançamento.',
      })
    }
  })

export type LancamentoFormValues = z.infer<typeof lancamentoSchema>
