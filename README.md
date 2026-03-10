# Jitterbit Orders — Desafio Técnico

[![GitHub](https://img.shields.io/badge/GitHub-niltongms%2Fjitterbit--desafio-181717?style=flat&logo=github)](https://github.com/niltongms/jitterbit-desafio.git)

> 🔗 **Repositório:** https://github.com/niltongms/jitterbit-desafio.git

API REST para gerenciamento de pedidos, desenvolvida como solução para o processo seletivo da **Jitterbit Professional Services**.

O projeto é um **monorepo** com backend Node.js + MongoDB e frontend React, orquestrados com Docker Compose e documentados com Swagger.

---

## Índice

1. [Estrutura do projeto](#estrutura-do-projeto)
2. [Decisões técnicas](#decisões-técnicas)
3. [Pré-requisitos e instalação](#pré-requisitos-e-instalação)
   - [Windows](#windows)
   - [macOS](#macos)
   - [Linux (Ubuntu/Debian)](#linux-ubuntudebian)
   - [Linux (Fedora/RHEL)](#linux-fedorarhel)
4. [Como rodar](#como-rodar)
5. [Variáveis de ambiente](#variáveis-de-ambiente)
6. [Endpoints da API](#endpoints-da-api)
7. [Mapeamento de campos](#mapeamento-de-campos)
8. [Testes](#testes)
9. [Deploy (gratuito)](#deploy-gratuito)
10. [Dependências](#dependências)

---

## Estrutura do projeto

```
jitterbit-desafio/
│
├── backend/                  # API REST — Node.js + Express + MongoDB
│   ├── src/
│   │   ├── config/           # Conexão com o banco de dados
│   │   ├── controllers/      # Recebe a requisição HTTP e devolve a resposta
│   │   ├── middlewares/      # Autenticação JWT e tratamento de erros
│   │   ├── models/           # Formato dos dados no banco (Mongoose schemas)
│   │   ├── routes/           # Mapeamento de URLs para controllers
│   │   ├── services/         # Lógica de negócio pura (sem HTTP)
│   │   ├── swagger/          # Configuração da documentação interativa
│   │   ├── utils/            # Mapper de campos e classes de erro customizadas
│   │   ├── app.js            # Configura o Express (middlewares, rotas)
│   │   └── server.js         # Conecta ao banco e inicia o servidor
│   ├── tests/                # Testes unitários com Jest
│   ├── .env.example          # Modelo das variáveis de ambiente
│   ├── Dockerfile
│   └── package.json
│
├── frontend/                 # Interface web — React + Vite
│   ├── src/
│   │   ├── components/       # Componentes visuais reutilizáveis
│   │   ├── hooks/            # useOrders — gerencia estado e chama a API
│   │   ├── services/         # Funções de comunicação com o backend (axios)
│   │   ├── styles/           # CSS global e variáveis de design
│   │   ├── App.jsx           # Componente raiz da aplicação
│   │   └── main.jsx          # Ponto de entrada do React
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── .gitignore                # Arquivos ignorados pelo Git (node_modules, .env…)
├── .tool-versions            # Versão do Node para o gerenciador asdf
├── docker-compose.yml        # Sobe os 3 serviços com um único comando
└── README.md
```

---

## Decisões técnicas

Esta seção explica o **porquê** de cada escolha de arquitetura, de forma direta.

### Arquitetura em camadas (backend)

O backend foi dividido em camadas com responsabilidades bem definidas:

```
Requisição HTTP
      ↓
  [ Route ]      → só define a URL e o método (GET, POST…)
      ↓
[ Controller ]   → extrai dados da req e devolve a res
      ↓
  [ Service ]    → toda a lógica de negócio fica aqui
      ↓
  [ Model ]      → fala com o banco de dados
```

**Por que isso importa?** Cada camada não sabe o que acontece nas outras. O service, por exemplo, não conhece `req` nem `res` — ele só recebe dados e retorna resultados. Isso facilita os testes (dá pra testar o service sem precisar subir o servidor) e deixa o código mais fácil de manter.

### Mapper de campos (`utils/orderMapper.js`)

O cliente envia os dados com nomes em português (`numeroPedido`, `valorTotal`…) mas o banco armazena em inglês (`orderId`, `value`…). Em vez de espalhar essa transformação pelo código, ela foi isolada em uma função pura e testável.

**Por que isso importa?** Se o contrato com o cliente mudar, só um arquivo precisa ser alterado.

### Classes de erro customizadas (`utils/errors.js`)

Foram criadas classes `NotFoundError` e `ValidationError` com o `statusCode` HTTP embutido. O middleware de erros lê esse código e responde com o status correto automaticamente.

**Por que isso importa?** Sem isso, cada controller precisaria de um `if/else` para decidir se o erro é 404 ou 400. Com as classes, o controller só lança o erro e o middleware cuida do resto.

### JWT sem persistência de sessão

A autenticação usa JWT (JSON Web Token). O token é gerado uma vez e enviado no header de cada requisição. O servidor não guarda nada — ele apenas valida a assinatura do token.

**Por que isso importa?** É stateless: escala horizontalmente sem precisar de sessões compartilhadas entre servidores.

### Separação `app.js` / `server.js`

O `app.js` configura o Express (rotas, middlewares) mas não abre nenhuma porta. O `server.js` conecta ao banco e chama o `listen`. Essa separação permite importar o `app` nos testes sem subir o servidor de verdade.

### Testes sem banco de dados

Os testes mockam o modelo Mongoose com `jest.mock()`. Isso significa que os testes rodam instantaneamente, sem precisar de MongoDB instalado, e testam apenas a lógica de negócio.

### Docker Compose

Os três serviços (MongoDB, API, Frontend) sobem juntos com `docker compose up --build`. O healthcheck garante que a API só sobe depois que o MongoDB estiver pronto — evitando erros de conexão na inicialização.

---

## Pré-requisitos e instalação

Você precisa de **Node.js 20+**, **Git** e **Docker**. Escolha seu sistema operacional:

---

### Windows

#### 1. Instalar o Node.js

Baixe o instalador LTS em [nodejs.org](https://nodejs.org) e execute. Isso instala o Node e o npm automaticamente.

Para verificar:

```powershell
node -v   # v20.x.x
npm -v    # 10.x.x
```

#### 2. Instalar o Git

Baixe em [git-scm.com](https://git-scm.com/download/win) e instale com as opções padrão.

#### 3. Instalar o Docker Desktop

Baixe em [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/) e instale. Após instalar, abra o Docker Desktop e aguarde ele inicializar (ícone na bandeja do sistema fica verde).

> **Requisito:** WSL 2 habilitado. O próprio instalador do Docker Desktop guia esse processo automaticamente no Windows 10/11.

#### 4. Clonar e configurar

Abra o **PowerShell** ou **Terminal** e execute:

```powershell
git clone https://github.com/niltongms/jitterbit-desafio.git
cd jitterbit-desafio

copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

---

### macOS

#### 1. Instalar o Homebrew (gerenciador de pacotes)

Se ainda não tiver instalado:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

#### 2. Instalar Node.js, Git e Docker

```bash
brew install node git
brew install --cask docker
```

Abra o **Docker.app** em `/Applications` e aguarde inicializar.

Para verificar:

```bash
node -v && npm -v && docker -v && git --version
```

#### 3. Clonar e configurar

```bash
git clone https://github.com/niltongms/jitterbit-desafio.git
cd jitterbit-desafio

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

---

### Linux (Ubuntu/Debian)

#### 1. Instalar Node.js 20

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### 2. Instalar Git e Docker

```bash
sudo apt-get update
sudo apt-get install -y git

# Docker
sudo apt-get install -y ca-certificates curl gnupg
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
  https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" \
  | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli docker-compose-plugin
```

#### 3. Configurar Docker sem sudo

```bash
sudo usermod -aG docker $USER
newgrp docker
```

#### 4. Clonar e configurar

```bash
git clone https://github.com/niltongms/jitterbit-desafio.git
cd jitterbit-desafio

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

---

### Linux (Fedora/RHEL)

#### 1. Instalar Node.js 20, Git e Docker

```bash
sudo dnf install -y nodejs git docker docker-compose-plugin
```

#### 2. Configurar Docker

```bash
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
newgrp docker
```

#### 3. (Opcional) Gerenciar versão do Node com asdf

O arquivo `.tool-versions` na raiz do projeto pina a versão exata do Node. Se você usa o asdf:

```bash
asdf plugin add nodejs
asdf install        # lê o .tool-versions e instala a versão correta
```

#### 4. Clonar e configurar

```bash
git clone https://github.com/niltongms/jitterbit-desafio.git
cd jitterbit-desafio

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

---

## Como rodar

### Com Docker (recomendado — funciona igual em todos os sistemas)

Na raiz do projeto:

```bash
docker compose up --build
```

Aguarde as mensagens `[DB] Conectado` e `[API] http://localhost:3000` aparecerem no terminal.

| Serviço        | URL                            |
| -------------- | ------------------------------ |
| Frontend       | http://localhost:5173          |
| API            | http://localhost:3000          |
| Swagger (docs) | http://localhost:3000/api-docs |
| MongoDB        | localhost:27017 (uso interno)  |

Para parar:

```bash
# CTRL+C no terminal, depois:
docker compose down
```

---

### Sem Docker (desenvolvimento local)

Requer MongoDB instalado e rodando na porta `27017`.

```bash
# Terminal 1 — API
cd backend
npm install
npm run dev

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
```

---

## Variáveis de ambiente

### `backend/.env`

| Variável     | Descrição                                | Exemplo                               |
| ------------ | ---------------------------------------- | ------------------------------------- |
| `MONGO_URI`  | URI de conexão com o MongoDB             | `mongodb://localhost:27017/jitterbit` |
| `JWT_SECRET` | Chave secreta para assinar os tokens JWT | `minha_chave_super_secreta`           |
| `PORT`       | Porta em que a API vai escutar           | `3000`                                |

> ⚠️ Nunca commite o arquivo `.env` com valores reais. O `.gitignore` já o exclui automaticamente.

### `frontend/.env`

| Variável       | Descrição               | Exemplo                 |
| -------------- | ----------------------- | ----------------------- |
| `VITE_API_URL` | URL base da API backend | `http://localhost:3000` |

> Variáveis do Vite precisam começar com `VITE_` para ficarem acessíveis no bundle do browser.

---

## Endpoints da API

### Autenticação (público)

| Método | Rota          | Descrição                             |
| ------ | ------------- | ------------------------------------- |
| `POST` | `/auth/token` | Gera um token JWT válido por 24 horas |

**Exemplo de resposta:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Pedidos (requer `Authorization: Bearer <token>`)

| Método   | Rota              | Status | Descrição              |
| -------- | ----------------- | ------ | ---------------------- |
| `POST`   | `/order`          | 201    | Cria um pedido         |
| `GET`    | `/order/list`     | 200    | Lista todos os pedidos |
| `GET`    | `/order/:orderId` | 200    | Busca pedido por ID    |
| `PUT`    | `/order/:orderId` | 200    | Atualiza um pedido     |
| `DELETE` | `/order/:orderId` | 204    | Remove um pedido       |

**Exemplo de corpo para `POST /order`:**

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

---

## Mapeamento de campos

A API recebe os dados com nomes em português (conforme o contrato com o cliente) e os transforma antes de salvar no banco:

| Campo recebido (cliente) | Campo salvo (banco) | Tipo   |
| ------------------------ | ------------------- | ------ |
| `numeroPedido`           | `orderId`           | String |
| `valorTotal`             | `value`             | Number |
| `dataCriacao`            | `creationDate`      | Date   |
| `idItem`                 | `productId`         | Number |
| `quantidadeItem`         | `quantity`          | Number |
| `valorItem`              | `price`             | Number |

Essa transformação é feita pela função `toOrderDocument()` em `backend/src/utils/orderMapper.js`.

---

## Testes

Os testes são unitários — rodam sem banco de dados, pois o Mongoose é mockado pelo Jest.

```bash
cd backend
npm install
npm test
```

Para rodar em modo watch (ideal durante o desenvolvimento):

```bash
npm run test:watch
```

O relatório de cobertura é gerado em `backend/coverage/lcov-report/index.html` — abra no browser para ver quais linhas estão cobertas.

**O que é testado:**

- `orderMapper` — todos os campos do mapeamento PT-BR → EN
- `orderService` — create, getById, list, update, delete (incluindo os casos de erro 404)

---

## Deploy (gratuito)

Para hospedar o projeto sem custo, a combinação recomendada é:

| Serviço        | Plataforma                                           |
| -------------- | ---------------------------------------------------- |
| Banco de dados | [MongoDB Atlas](https://cloud.mongodb.com) — M0 Free |
| API (backend)  | [Render](https://render.com) — Free tier             |
| Frontend       | [Vercel](https://vercel.com) — Hobby (gratuito)      |

### Passo a passo resumido

**1. MongoDB Atlas**

- Crie um cluster M0 (gratuito)
- Em _Network Access_, libere `0.0.0.0/0`
- Copie a URI de conexão: `mongodb+srv://user:senha@cluster.mongodb.net/jitterbit`

**2. Render (API)**

- Conecte o repositório GitHub
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `node src/server.js`
- Adicione as variáveis de ambiente: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`

**3. Vercel (Frontend)**

- Conecte o repositório GitHub
- Root Directory: `frontend`
- Adicione a variável: `VITE_API_URL=https://sua-api.onrender.com`

> **Atenção:** O Render no plano gratuito hiberna após 15 minutos sem uso. A primeira requisição pode demorar ~30 segundos para o servidor "acordar". Isso é comportamento normal do free tier.

---

## Dependências

### Backend

| Pacote               | Ambiente | Por que foi escolhido                                                                    |
| -------------------- | -------- | ---------------------------------------------------------------------------------------- |
| `express`            | Produção | Framework HTTP mais utilizado no ecossistema Node — maduro e com vasta documentação      |
| `mongoose`           | Produção | ODM para MongoDB — adiciona schemas, validação e queries tipadas                         |
| `jsonwebtoken`       | Produção | Implementação de JWT — autenticação stateless sem necessidade de sessão                  |
| `dotenv`             | Produção | Carrega variáveis do `.env` para `process.env` — padrão da indústria                     |
| `cors`               | Produção | Habilita o browser a fazer requisições cross-origin para a API                           |
| `swagger-jsdoc`      | Produção | Gera a especificação OpenAPI a partir de comentários nas rotas                           |
| `swagger-ui-express` | Produção | Serve a interface interativa do Swagger em `/api-docs`                                   |
| `nodemon`            | Dev      | Reinicia o servidor automaticamente ao salvar — elimina `Ctrl+C` + `node` a cada mudança |
| `jest`               | Dev      | Framework de testes mais popular do ecossistema Node                                     |
| `supertest`          | Dev      | Permite testar rotas HTTP sem precisar subir o servidor                                  |

### Frontend

| Pacote                 | Por que foi escolhido                                                                               |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| `react`                | Biblioteca de UI mais adotada no mercado — componentes, estado, ciclo de vida                       |
| `react-dom`            | Responsável por renderizar os componentes React no HTML do browser                                  |
| `axios`                | Cliente HTTP com API mais simples que o `fetch` nativo — interceptors, defaults, erros padronizados |
| `vite`                 | Bundler moderno muito mais rápido que o Create React App — hot reload instantâneo                   |
| `@vitejs/plugin-react` | Habilita JSX e Fast Refresh no Vite                                                                 |

---

<div align="center">

Feito por **Elenilton Gomes**

_Soli Deo Gloria_

</div>
