# Aegis API

API REST para gestão de agentes, pacientes, prontuários, tendas, dados epidemiológicos e alertas de segurança, com autenticação JWT e documentação Swagger.

## Stack

- Node.js + Express
- Prisma ORM + MySQL (adapter MariaDB)
- JWT (`jsonwebtoken`)
- Swagger (`swagger-jsdoc` + `swagger-ui-express`)

## Requisitos

- Node.js 18+
- MySQL/MariaDB em execução

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Copie o arquivo de exemplo para `.env`:

Linux/macOS:

```bash
cp .env.example .env
```

Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

3. Ajuste o arquivo `.env`:

```env
PORT=3000
DATABASE_URL="mysql://root@localhost:3306/aegis"
JWT_SECRET="troque-este-segredo-em-producao"
JWT_EXPIRES_IN="8h"
```

4. Sincronize o banco com o schema:

```bash
node .\node_modules\prisma\build\index.js db push
```

5. Popule dados de teste:

```bash
node prisma/seed.js
```

## Executar

```bash
npm run dev
```

API padrão: `http://localhost:3000`

## Documentação (Swagger)

- UI: `http://localhost:3000/docs`
- JSON OpenAPI: `http://localhost:3000/docs.json`

## Autenticação

- Endpoint público de login: `POST /auth/login`
- Envie no body:

```json
{
  "registroProfissional": "CRM-12345",
  "senha": "senha123"
}
```

- Em caso de sucesso, a API retorna `token` JWT.
- Use nas rotas protegidas:

```http
Authorization: Bearer <seu_token>
```

## Rotas

### Públicas

- `POST /auth/login`

### Protegidas (JWT)

- `/agente/*`
- `/paciente/*`
- `/prontuario/*`
- `/tenda/*`
- `/dadoepidemiologico/*`
- `/alertaseguranca/*`

## Estrutura do projeto

```text
src/
  controllers/      # Regras dos endpoints
  data/             # Prisma client/adapter
  docs/             # Configuração Swagger
  middlewares/      # Middleware JWT
  routes/           # Definição de rotas
  services/         # Segurança e JWT
prisma/
  schema.prisma
  seed.js
server.js
```

## Observações

- Senhas são armazenadas com hash seguro (`scrypt` + salt) no `security.service`.
- O seed cria dados iniciais úteis para testes de login e CRUD.
