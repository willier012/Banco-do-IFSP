# Banco Digital

## Sobre o projeto

O Banco Digital é um sistema bancário desenvolvido como projeto prático do IFSP. Seu objetivo é permitir que usuários gerenciem suas contas bancárias e realizem transações financeiras por meio de uma plataforma web.

Cada usuário pode possuir mais de uma conta bancária, consultar seus dados e realizar transferências entre diferentes contas.

## Tecnologias utilizadas

### Frontend
- React
- JavaScript
- Tailwind CSS

### Backend
- Node.js
- Express
- JavaScript
- Prisma ORM
- PostgreSQL

## Funcionalidades

- Cadastro e gerenciamento de usuários.
- Criação de múltiplas contas bancárias por usuário.
- Consulta das contas cadastradas.
- Atualização e exclusão de contas.
- Consulta de informações de outras contas.
- Realização de transferências entre contas.
- Validação de dados e IDs por middlewares.
- Registro de requisições realizadas na API.

## Estrutura do projeto

```text
Banco/
├── backend/
│   ├── src/
│   ├── prisma/
│   ├── package.json
│   └── .env
├── frontend/
│   └── package.json
├── README.md
└── .gitignore
```

## Como instalar e executar

### 1. Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js
- PostgreSQL
- Git

### 2. Configurar as variáveis de ambiente

Dentro da pasta `backend`, crie um arquivo chamado `.env` e configure as seguintes variáveis:

```env
DATABASE_URL="sua_url_de_conexao_com_o_postgresql"
JWT_SECRET="sua_chave_secreta"
```

- `DATABASE_URL`: endereço de conexão com o banco de dados PostgreSQL.
- `JWT_SECRET`: chave secreta utilizada para assinar e verificar os tokens JWT.

### 3. Instalar as dependências

É necessário instalar as dependências separadamente na raiz do projeto e na pasta backend.

Na raiz do projeto (`Banco`):

```bash
npm install
```

Dentro da pasta `backend`:

```bash
cd backend
npm install
```

### 4. Preparar o Prisma

Após instalar as dependências, execute o comando de configuração do Prisma utilizado pelo projeto para gerar e preparar o cliente de acesso ao banco de dados.

### 5. Executar o projeto

Para iniciar o sistema, abra dois terminais.

**Terminal 1 — Na raiz do projeto (`Banco`):**

```bash
npm run dev
```

**Terminal 2 — Na pasta `backend`:**

```bash
cd backend
npm run dev
```

Os dois processos devem permanecer em execução para que o frontend consiga se comunicar com o backend.

### 6. Prisma Studio (opcional)

O Prisma Studio pode ser utilizado para visualizar e gerenciar os dados do banco de dados por uma interface visual.

## Banco de dados

O sistema utiliza PostgreSQL para armazenar as informações e Prisma ORM para realizar a comunicação entre o backend e o banco de dados.

As principais entidades são:

- **Usuario:** armazena os dados dos usuários cadastrados.
- **Conta:** armazena os dados das contas bancárias, incluindo número, tipo e saldo.

Um usuário pode possuir várias contas, estabelecendo uma relação de um para muitos (1:N).

## Objetivo acadêmico

O projeto foi desenvolvido como parte de uma atividade prática do IFSP, com o objetivo de aplicar conhecimentos de desenvolvimento web, integração entre frontend e backend, gerenciamento de banco de dados, operações CRUD e comunicação com APIs.