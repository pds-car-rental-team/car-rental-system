# Karter

Sistema web de gestão para locadoras de veículos, desenvolvido na disciplina Processos e Desenvolvimento de Software.

Centraliza o cadastro de clientes e veículos, a consulta de disponibilidade da frota, o registro de locações e devoluções, o controle financeiro e o painel de indicadores da operação.

## Funcionalidades

- **Painel de indicadores:** taxa de ocupação da frota, locações ativas e em atraso, receitas, despesas e resultado líquido com filtro de período.
- **Clientes:** cadastro, edição, exclusão e busca paginada com validação de CPF e e-mail únicos.
- **Veículos:** cadastro, edição, exclusão e filtros por categoria e situação (`Disponível`, `Alugado`, `Em manutenção`).
- **Disponibilidade da frota:** consulta dedicada dos veículos livres por categoria e busca.
- **Locações e devoluções:** registro de locações, acompanhamento de atrasos, histórico com filtros e devolução com cálculo automático do valor final (no prazo, antecipada ou com multa/diárias extras por atraso).
- **Financeiro:** lançamentos manuais de receitas e despesas por categoria, além de lançamento automático de receita ao concluir uma devolução.

## Tecnologias

- **Backend:** Java 21, Spring Boot 4, Spring Data JPA, Flyway, PostgreSQL
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Hook Form, Zod
- **Testes e qualidade:** JUnit 5, Mockito, Testcontainers, Vitest, oxlint

## Como rodar

Requisitos: JDK 21 ou mais novo, Node 24 (`.nvmrc`), pnpm (`corepack enable`) e Docker. Não é preciso criar `.env`.
Passo a passo completo, configurações opcionais e solução de problemas: [docs/configuracao.md](docs/configuracao.md).

```bash
# 1. Banco de dados
docker compose up -d

# 2. API (http://localhost:8080 — documentação em /swagger-ui.html)
cd backend
./mvnw spring-boot:run

# 3. Interface (http://localhost:5173), em outro terminal
cd frontend
pnpm install
pnpm dev
```

No Windows, use `.\mvnw.cmd` no lugar de `./mvnw`. A API sobe no perfil `dev` com clientes, veículos, locações e lançamentos financeiros fictícios para facilitar os testes.

## Testes e validação

```bash
cd backend && ./mvnw test                              # exige Docker em execução
cd frontend && pnpm typecheck && pnpm lint && pnpm test
```

## Como contribuir

Antes de desenvolver uma história, leia os [padrões do projeto](docs/README.md).
Quem usa agentes de IA (Claude Code, Codex, Antigravity, etc.) não precisa configurar nada: as regras estão no [AGENTS.md](AGENTS.md).

## Situação do backlog

| História | Situação |
| --- | --- |
| Cadastrar e consultar clientes (SCRUM-11) | Implementada |
| Cadastrar e consultar veículos (SCRUM-12) | Implementada |
| Consultar disponibilidade da frota (SCRUM-13) | Implementada |
| Registrar nova locação (SCRUM-37–SCRUM-44) | Implementada |
| Registrar devolução com cálculo de valor final (SCRUM-15) | Implementada |
| Consultar histórico e locações atrasadas (SCRUM-18) | Implementada |
| Controle financeiro e receita automática (SCRUM-16) | Implementada |
| Painel de indicadores da operação (SCRUM-17) | Implementada |
