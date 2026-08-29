# 🏎️ Formula One API

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue.style=for-the-badge)

Uma API RESTful simples e modular construída com **TypeScript** e **Fastify**, projetada para fornecer dados sobre equipes, pilotos e corridas de Fórmula 1.

## 🚀 Tecnologias e Destaques

- **[Fastify](https://www.fastify.io/)**: Framework web de alta performance.
- **[TypeBox](https://github.com/sinclairzx81/typebox)**: Validação de dados e contratos de rotas estáticos.
- **Arquitetura Modular**: Separação clara de responsabilidades (`controllers`, `routes`, `data`, `types`).
- **CORS Habilitado**: Pronto para ser consumido por aplicações web front-end.

---

## 🛠️ Estrutura do Projeto

```text
src/
├── controllers/    # Lógica de negócio por recurso (teams, drivers)
├── data/           # Fonte de dados estáticos
├── routes/         # Definição e registro das rotas da API
├── types/          # Schemas do TypeBox e tipos TypeScript
└── server.ts       # Ponto de entrada e configuração do Fastify

## 🛠️ Estrutura do Projeto

```text
src/
├── controllers/    # Lógica de negócio por recurso (teams, drivers)
├── data/           # Fonte de dados estáticos
├── routes/         # Definição e registro das rotas da API
├── types/          # Schemas do TypeBox e tipos TypeScript
└── server.ts       # Ponto de entrada e configuração do Fastify
```

---

## 💻 Como Rodar o Projeto

### Pré-requisitos
- Node.js (versão >= 18)
- npm, yarn ou pnpm

### Passos

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/formula-one-api.git
   cd formula-one-api
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run start:dev
   ```
   A API estará rodando em `http://localhost:3333`.

## 📌 Endpoints da API

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/teams` | Retorna a lista de todas as equipes |
| `GET` | `/teams/:id` | Retorna os detalhes de uma equipe e seus pilotos |
| `GET` | `/drivers` | Retorna a lista de todos os pilotos |
| `GET` | `/drivers/:id` | Retorna os detalhes de um piloto e sua equipe |

---

## 🔍 Exemplos de Resposta

### `GET /teams/1` (Detalhes da Equipe)

```json
{
  "team": {
    "id": 1,
    "name": "Ferrari",
    "base": "Maranello, Italy",
    "country": "Italy"
  },
  "drivers": [
    { "id": 1, "name": "Charles Leclerc", "teamId": 1 },
    { "id": 2, "name": "Lewis Hamilton", "teamId": 1 }
  ]
}
```

### `GET /drivers/3` (Detalhes do Piloto)

```json
{
  "driver": {
    "id": 3,
    "name": "Max Verstappen",
    "teamId": 2,
    "team": {
      "id": 2,
      "name": "Red Bull Racing"
    }
  }
}
```

---

## 🧪 Scripts Disponíveis

- `npm run start:dev`: Executa a aplicação em modo de desenvolvimento (`tsx`).
- `npm run start:watch`: Executa a aplicação com auto-reload ativado.
- `npm run dist`: Gera a build de produção em JavaScript minificado via `tsup`.
- `npm run start:dist`: Roda a versão gerada na pasta `dist`.

---

## 🛣️ Próximos Passos (Roadmap)

- [ ] Adicionar testes automatizados (Vitest + Supertest).
- [ ] Integrar banco de dados (SQLite / PostgreSQL com Prisma).
- [ ] Documentação OpenAPI/Swagger gerada automaticamente pelos schemas TypeBox.
- [ ] Adicionar pipeline de CI/CD via GitHub Actions.

---

## 🎬 Evidência de Execução

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)