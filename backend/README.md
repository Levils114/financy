# Financy - Backend API

Uma API GraphQL completa para gerenciamento de finanças pessoais desenvolvida com TypeScript, GraphQL, Prisma e SQLite.

## 🚀 Características

- ✅ Autenticação com JWT
- ✅ Gerenciamento de categorias
- ✅ Gerenciamento de transações (receita e despesa)
- ✅ Isolamento de dados por usuário
- ✅ GraphQL API
- ✅ CORS habilitado
- ✅ TypeScript com tipos rigorosos
- ✅ SQLite para persistência de dados

## 📋 Requisitos

- Node.js >= 18.x
- npm ou yarn

## 🔧 Instalação

### 1. Clonar/Navegar para o repositório

```bash
cd financy-backend
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
JWT_SECRET=sua_chave_secreta_muito_segura_aqui
DATABASE_URL=file:./prisma/dev.db
PORT=4000
```

⚠️ **Importante**: Em produção, altere `JWT_SECRET` para uma chave segura.

### 4. Configurar banco de dados

Gere o cliente Prisma:

```bash
npm run prisma:generate
```

Execute as migrações:

```bash
npm run prisma:migrate
```

### 5. (Opcional) Executar seed de dados

Para popular o banco de dados com dados de teste:

```bash
npm run prisma:seed
```

**Usuário de teste:**

- Email: `test@example.com`
- Password: `password123`

## 🏃 Executar a aplicação

### Desenvolvimento (com hot-reload)

```bash
npm run dev
```

A API estará disponível em: **http://localhost:4000**

### Build para produção

```bash
npm run build
```

### Executar em produção

```bash
npm start
```

## 📊 Banco de dados

### Visualizar dados (Prisma Studio)

```bash
npm run prisma:studio
```

Isso abrirá uma interface web para gerenciar os dados do banco de dados.

## 🧪 Testando a API

### Via GraphQL Playground

Acesse **http://localhost:4000** e você verá o Apollo Sandbox, uma IDE completa para testar queries e mutations.

### Exemplos de Queries e Mutations

#### 1. Registrar um novo usuário

```graphql
mutation {
  register(
    email: "usuario@example.com"
    password: "senha123"
    name: "Seu Nome"
  ) {
    token
    user {
      id
      email
      name
    }
  }
}
```

#### 2. Fazer login

```graphql
mutation {
  login(email: "usuario@example.com", password: "senha123") {
    token
    user {
      id
      email
      name
    }
  }
}
```

**Copie o token retornado e adicione-o no header:**

- Header name: `Authorization`
- Header value: `Bearer <seu_token_aqui>`

#### 3. Obter dados do usuário autenticado

```graphql
query {
  me {
    id
    email
    name
    createdAt
    updatedAt
  }
}
```

#### 4. Criar uma categoria

```graphql
mutation {
  createCategory(name: "Alimentação", color: "#FF6B6B") {
    id
    name
    color
    createdAt
  }
}
```

#### 5. Listar categorias

```graphql
query {
  categories {
    id
    name
    color
    createdAt
  }
}
```

#### 6. Atualizar uma categoria

```graphql
mutation {
  updateCategory(
    id: "categoria_id"
    name: "Nova Alimentação"
    color: "#51CF66"
  ) {
    id
    name
    color
  }
}
```

#### 7. Deletar uma categoria

```graphql
mutation {
  deleteCategory(id: "categoria_id")
}
```

#### 8. Criar uma transação

```graphql
mutation {
  createTransaction(
    description: "Almoço"
    amount: 25.50
    type: "expense"
    categoryId: "categoria_id"
    date: "2024-01-15T12:00:00Z"
  ) {
    id
    description
    amount
    type
    category {
      name
    }
    date
    createdAt
  }
}
```

#### 9. Listar transações

```graphql
query {
  transactions(limit: 10, offset: 0) {
    id
    description
    amount
    type
    category {
      name
      color
    }
    date
    createdAt
  }
}
```

#### 10. Atualizar uma transação

```graphql
mutation {
  updateTransaction(
    id: "transacao_id"
    description: "Novo almoço"
    amount: 30.00
  ) {
    id
    description
    amount
  }
}
```

#### 11. Deletar uma transação

```graphql
mutation {
  deleteTransaction(id: "transacao_id")
}
```

## 📁 Estrutura do Projeto

```
financy-backend/
├── src/
│   ├── server.ts                 # Servidor principal
│   ├── schema.graphql            # Schema GraphQL
│   ├── resolvers/
│   │   ├── user.ts               # Resolvers de autenticação
│   │   ├── category.ts           # Resolvers de categorias
│   │   ├── transaction.ts        # Resolvers de transações
│   │   └── index.ts              # Combinação de todos os resolvers
│   ├── middleware/
│   │   └── auth.ts               # Middleware de autenticação
│   ├── lib/
│   │   └── jwt.ts                # Funções de JWT
│   └── types/
│       └── context.ts            # Tipos de contexto GraphQL
├── prisma/
│   ├── schema.prisma             # Schema do banco de dados
│   └── seed.ts                   # Script para popular o DB
├── .env.example                  # Exemplo de variáveis de ambiente
├── .gitignore                    # Arquivos ignorados pelo git
├── tsconfig.json                 # Configuração do TypeScript
├── package.json                  # Dependências e scripts
└── README.md                     # Este arquivo
```

## 🔐 Segurança

- Senhas são hasheadas usando Base64 (em produção, usar bcrypt)
- Tokens JWT com expiração de 7 dias
- Autenticação necessária para operações sensíveis
- Isolamento de dados por usuário

## ⚙️ Variáveis de Ambiente

| Variável       | Descrição                       | Exemplo                |
| -------------- | ------------------------------- | ---------------------- |
| `JWT_SECRET`   | Chave secreta para assinar JWTs | `seu_super_secret_key` |
| `DATABASE_URL` | URL de conexão com o banco      | `file:./prisma/dev.db` |
| `PORT`         | Porta do servidor               | `4000`                 |

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 📧 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.

---

**Desenvolvido com ❤️ usando TypeScript, GraphQL, Prisma e SQLite**
