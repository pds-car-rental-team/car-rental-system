import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm, useWatch } from 'react-hook-form'

import { FormModalBody, FormModalFooter, FormModalRow } from '@/components/FormModal'
import { Select } from '@/components/Select'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ApiError, mensagemDeErro } from '@/lib/http'

import type { CategoriaLancamento, TipoLancamento } from '../api'
import { CATEGORIAS_POR_TIPO, dataLocalIso, ROTULO_CATEGORIA, ROTULO_TIPO } from '../formatters'
import { lancamentoSchema, type LancamentoFormValues } from '../schema'

const OPCOES_TIPO = (Object.keys(ROTULO_TIPO) as TipoLancamento[]).map((valor) => ({
  valor,
  rotulo: ROTULO_TIPO[valor],
}))

interface Props {
  onSubmit: (valores: LancamentoFormValues) => Promise<unknown>
  onCancel: () => void
}

const CAMPOS_VALIDOS = new Set(['tipo', 'categoria', 'descricao', 'valor', 'data'])

export function LancamentoForm({ onSubmit, onCancel }: Props) {
  const {
    control,
    register,
    getValues,
    setValue,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LancamentoFormValues>({
    resolver: zodResolver(lancamentoSchema),
    defaultValues: {
      tipo: 'DESPESA',
      categoria: '',
      descricao: '',
      valor: '',
      data: dataLocalIso(),
    },
  })

  const tipoAtual = useWatch({ control, name: 'tipo' })
  const opcoesCategoria = CATEGORIAS_POR_TIPO[tipoAtual].map((valor) => ({
    valor,
    rotulo: ROTULO_CATEGORIA[valor],
  }))

  const enviar = handleSubmit(async (valores) => {
    try {
      await onSubmit(valores)
    } catch (erro) {
      if (erro instanceof ApiError && erro.errosDeCampo.length > 0) {
        for (const { campo, mensagem } of erro.errosDeCampo) {
          if (CAMPOS_VALIDOS.has(campo)) {
            setError(campo as keyof LancamentoFormValues, { message: mensagem })
          }
        }
      } else {
        setError('root', { message: mensagemDeErro(erro) })
      }
    }
  })

  return (
    <form onSubmit={enviar} noValidate className="flex min-h-0 flex-1 flex-col">
      <FormModalBody>
        <FormModalRow>
          <Field data-invalid={!!errors.tipo}>
            <FieldLabel htmlFor="tipo">Tipo</FieldLabel>
            <Controller
              control={control}
              name="tipo"
              render={({ field }) => (
                <Select<TipoLancamento>
                  id="tipo"
                  opcoes={OPCOES_TIPO}
                  valor={field.value}
                  aoMudar={(novoTipo) => {
                    field.onChange(novoTipo)
                    const permitidas = CATEGORIAS_POR_TIPO[novoTipo] as readonly string[]
                    if (!permitidas.includes(getValues('categoria'))) {
                      setValue('categoria', '', { shouldValidate: false })
                    }
                  }}
                  invalido={!!errors.tipo}
                />
              )}
            />
            <FieldError errors={[errors.tipo]} />
          </Field>

          <Field data-invalid={!!errors.categoria}>
            <FieldLabel htmlFor="categoria">Categoria</FieldLabel>
            <Controller
              control={control}
              name="categoria"
              render={({ field }) => (
                <Select<CategoriaLancamento>
                  id="categoria"
                  placeholder="Selecione a categoria"
                  opcoes={opcoesCategoria}
                  valor={(field.value || undefined) as CategoriaLancamento | undefined}
                  aoMudar={field.onChange}
                  invalido={!!errors.categoria}
                />
              )}
            />
            <FieldError errors={[errors.categoria]} />
          </Field>
        </FormModalRow>

        <Field data-invalid={!!errors.descricao}>
          <FieldLabel htmlFor="descricao">Descrição</FieldLabel>
          <Input
            id="descricao"
            maxLength={200}
            autoComplete="off"
            placeholder="Ex.: Troca de óleo — Onix"
            aria-invalid={!!errors.descricao}
            {...register('descricao')}
          />
          <FieldError errors={[errors.descricao]} />
        </Field>

        <FormModalRow>
          <Field data-invalid={!!errors.valor}>
            <FieldLabel htmlFor="valor">Valor (R$)</FieldLabel>
            <Input
              id="valor"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0,00"
              aria-invalid={!!errors.valor}
              {...register('valor')}
            />
            <FieldError errors={[errors.valor]} />
          </Field>

          <Field data-invalid={!!errors.data}>
            <FieldLabel htmlFor="data">Data</FieldLabel>
            <Input id="data" type="date" aria-invalid={!!errors.data} {...register('data')} />
            <FieldError errors={[errors.data]} />
          </Field>
        </FormModalRow>

        {errors.root && (
          <p role="alert" className="font-medium text-destructive">
            {errors.root.message}
          </p>
        )}
      </FormModalBody>

      <FormModalFooter rotuloEnviar="Registrar lançamento" enviando={isSubmitting} aoCancelar={onCancel} />
    </form>
  )
}
