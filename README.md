# Kanban

API REST para gerenciamento de fluxo de tarefas no estilo kanban.

## Tecnologias

- [Bun] - Runtime e Package Manager
- [Express] - Framework HTTP
- [Drizzle ORM] - ORM
- [PostgreSQL 17] - Banco de Dados

## Requisitos

- [Docker]
- [Docker Compose]

## Configuração

Clone o repositório e crie o arquivo de variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o `.env` com suas credenciais.


## Rodando o projeto
```bash
docker compose up -d --build
```

Aplicar as migrations no banco:
```bash
docker compose exec app bunx drizzle-kit migrate
```
