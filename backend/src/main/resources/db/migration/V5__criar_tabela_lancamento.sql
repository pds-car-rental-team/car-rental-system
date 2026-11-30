CREATE TABLE lancamento (
    id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    tipo          VARCHAR(20)   NOT NULL,
    categoria     VARCHAR(30)   NOT NULL,
    descricao     VARCHAR(200)  NOT NULL,
    valor         NUMERIC(12,2) NOT NULL,
    data          DATE          NOT NULL,
    locacao_id    BIGINT,
    criado_em     TIMESTAMPTZ   NOT NULL,
    atualizado_em TIMESTAMPTZ   NOT NULL,
    CONSTRAINT fk_lancamento_locacao FOREIGN KEY (locacao_id) REFERENCES locacao (id),
    CONSTRAINT ck_lancamento_tipo CHECK (tipo IN ('RECEITA', 'DESPESA')),
    CONSTRAINT ck_lancamento_categoria CHECK (categoria IN (
        'LOCACAO', 'MULTA', 'OUTRAS_RECEITAS',
        'MANUTENCAO', 'SEGURO', 'COMBUSTIVEL', 'LIMPEZA', 'IMPOSTO', 'OUTRAS_DESPESAS'
    )),
    CONSTRAINT ck_lancamento_valor_positivo CHECK (valor > 0)
);

-- Índices para filtros por período, tipo, ordenação e vínculo opcional com locação.
CREATE INDEX ix_lancamento_data ON lancamento (data);
CREATE INDEX ix_lancamento_tipo ON lancamento (tipo);
CREATE INDEX ix_lancamento_locacao_id ON lancamento (locacao_id);
