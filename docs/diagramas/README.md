# Diagramas UML — Karter

Diagramas de análise e projeto do sistema **Karter** (gestão de locadoras de veículos), extraídos diretamente do código-fonte atual.

Os arquivos `.mmd` nesta pasta podem ser abertos no [Mermaid Live Editor](https://mermaid.live/) para exportar em PNG ou SVG em alta resolução, ou colados diretamente na Wiki do GitHub.

---

## 1. Diagrama de Classes (Modelo de Domínio)

Arquivo fonte: [classes.mmd](classes.mmd)

```mermaid
classDiagram
    direction LR

    class Cliente {
        -Long id
        -String nome
        -String cpf
        -String email
        -String telefone
        -Instant criadoEm
        -Instant atualizadoEm
        +atualizar(nome, cpf, email, telefone) void
    }

    class Veiculo {
        -Long id
        -String placa
        -String modelo
        -CategoriaVeiculo categoria
        -BigDecimal valorDiaria
        -SituacaoVeiculo situacao
        -Instant criadoEm
        -Instant atualizadoEm
        +atualizar(placa, modelo, categoria, valorDiaria, situacao) void
        +alterarSituacao(novaSituacao) void
    }

    class Locacao {
        -Long id
        -LocalDate dataRetirada
        -LocalDate dataPrevistaDevolucao
        -LocalDate dataDevolucao
        -BigDecimal valorDiaria
        -BigDecimal valorPrevisto
        -BigDecimal valorFinal
        -StatusLocacao status
        -Instant criadoEm
        -Instant atualizadoEm
        +estaAtrasada(referencia) boolean
        +devolver(dataDevolucao, valorFinal) void
    }

    class Lancamento {
        -Long id
        -TipoLancamento tipo
        -CategoriaLancamento categoria
        -String descricao
        -BigDecimal valor
        -LocalDate data
        -Instant criadoEm
        -Instant atualizadoEm
        +isAutomatico() boolean
    }

    class CategoriaVeiculo {
        <<enumeration>>
        ECONOMICO
        HATCH
        SEDAN
        SUV
        UTILITARIO
    }

    class SituacaoVeiculo {
        <<enumeration>>
        DISPONIVEL
        ALUGADO
        EM_MANUTENCAO
    }

    class StatusLocacao {
        <<enumeration>>
        ABERTA
        FINALIZADA
        CANCELADA
    }

    class TipoLancamento {
        <<enumeration>>
        RECEITA
        DESPESA
    }

    class CategoriaLancamento {
        <<enumeration>>
        LOCACAO
        MULTA
        OUTRAS_RECEITAS
        MANUTENCAO
        SEGURO
        COMBUSTIVEL
        LIMPEZA
        IMPOSTO
        OUTRAS_DESPESAS
        +pertenceAoTipo(tipo) boolean
    }

    Cliente "1" --> "0..*" Locacao : realiza
    Veiculo "1" --> "0..*" Locacao : alugado em
    Locacao "0..1" <-- "0..1" Lancamento : gera receita automatica

    Veiculo --> CategoriaVeiculo
    Veiculo --> SituacaoVeiculo
    Locacao --> StatusLocacao
    Lancamento --> TipoLancamento
    Lancamento --> CategoriaLancamento
    CategoriaLancamento --> TipoLancamento
```

**Destaques do domínio:**
- `Cliente` e `Veiculo` possuem restrições de unicidade (`cpf` e `placa`).
- `Locacao` guarda um *snapshot* de `valorDiaria` no momento da retirada para preservar o histórico caso o preço do veículo mude depois.
- Ao concluir uma devolução (`devolver`), o sistema atualiza o veículo para `DISPONIVEL` e gera automaticamente um `Lancamento` de receita vinculado à `Locacao` (`isAutomatico() == true`).

---

## 2. Diagrama de Componentes

Arquivo fonte: [componentes.mmd](componentes.mmd)

```mermaid
flowchart TB
    subgraph FE["Frontend — React 19 + TypeScript + Vite"]
        direction TB
        LAYOUT["AppLayout & Router"]
        F_CLI["features/clientes"]
        F_VEI["features/veiculos\n(Cadastro + Disponibilidade)"]
        F_LOC["features/locacoes\n(Locações + Devolução)"]
        F_FIN["features/financeiro"]
        F_IND["features/indicadores\n(Painel)"]
        HTTP["lib/http + TanStack Query"]

        LAYOUT --> F_CLI & F_VEI & F_LOC & F_FIN & F_IND
        F_CLI & F_VEI & F_LOC & F_FIN & F_IND --> HTTP
    end

    subgraph BE["Backend — Spring Boot 4 (br.com.carrental)"]
        direction TB
        M_CLI["cliente\n/api/v1/clientes"]
        M_VEI["veiculo\n/api/v1/veiculos"]
        M_LOC["locacao\n/api/v1/locacoes"]
        M_FIN["financeiro\n/api/v1/lancamentos"]
        M_IND["indicador\n/api/v1/indicadores"]
        M_SHA["shared\n(exceções, paginação, validações)"]

        M_LOC --> M_CLI
        M_LOC --> M_VEI
        M_LOC --> M_FIN
        M_IND --> M_VEI
        M_IND --> M_LOC
        M_IND --> M_FIN

        M_CLI & M_VEI & M_LOC & M_FIN & M_IND -.-> M_SHA
    end

    subgraph DB["Persistência"]
        PG[("PostgreSQL 17\n+ Flyway Migrations")]
    end

    HTTP -- "REST / JSON\n(Proxy Vite /api)" --> M_CLI & M_VEI & M_LOC & M_FIN & M_IND
    M_CLI & M_VEI & M_LOC & M_FIN & M_IND -- "Spring Data JPA / JDBC" --> PG
```

**Destaques arquiteturais:**
- Organização **modular por área de negócio** espelhada no backend (`br.com.carrental.<modulo>`) e no frontend (`src/features/<modulo>`).
- Cada módulo do backend segue camadas `Controller → Service → Repository`, expondo apenas DTOs (`Request`/`Response`).
- `locacao` orquestra `cliente`, `veiculo` e `financeiro`; `indicador` consolida consultas agregadas de `veiculo`, `locacao` e `financeiro`.

---

## 3. Diagrama de Implantação

Arquivo fonte: [implantacao.mmd](implantacao.mmd)

```mermaid
flowchart LR
    subgraph CLIENTE["Estação do Usuário"]
        BROWSER["Navegador Web\n(SPA Karter)"]
    end

    subgraph HOST["Servidor / Máquina de Execução"]
        direction LR

        subgraph NODE["Node.js 24 — Porta 5173"]
            VITE["Vite Dev Server\nReact 19 + Proxy /api"]
        end

        subgraph JVM["JDK 21+ — Porta 8080"]
            API["Spring Boot 4\nCarRentalApiApplication\n(Tomcat Embutido + Swagger UI)"]
        end

        subgraph DOCKER["Docker Engine — 127.0.0.1:5432"]
            PG[("Container car-rental-postgres\nPostgreSQL 17 Alpine")]
            VOL[("Volume postgres-data")]
            PG --- VOL
        end

        VITE -- "HTTP /api/*" --> API
        API -- "JDBC / TCP 5432\n(Flyway + Hibernate)" --> PG
    end

    BROWSER -- "HTTP :5173\n(Local ou Tailscale)" --> VITE
    BROWSER -. "HTTP :8080/swagger-ui.html" .-> API
```

**Destaques de implantação:**
- O navegador fala apenas com o servidor frontend (`:5173`), que faz proxy de `/api/*` para a API (`:8080`), evitando CORS em desenvolvimento.
- O banco PostgreSQL roda em container Docker isolado em `127.0.0.1:5432` (não exposto na rede externa), com persistência no volume `postgres-data` e esquema versionado via Flyway.
