# produtosTec

Projeto de conclusão de curso (UMC) em desenvolvimento: a base de um sistema
com cadastro e login de usuários e áreas protegidas por nível de acesso
(`USER`, `MODERATOR` e `ADMIN`).

## Tecnologias

- [Next.js](https://nextjs.org) (App Router) e React
- TypeScript
- Tailwind CSS
- Prisma com MySQL/MariaDB
- Autenticação com JWT (cookie `token`) e senhas com hash bcrypt

## Como rodar localmente

Pré-requisitos: Node.js e um banco MySQL/MariaDB (ou Docker, usando o
`docker-compose.yml` do projeto).

```bash
# 1. Instale as dependências
npm install

# 2. Configure o ambiente
cp .env.example .env
# preencha os valores no .env (veja a lista abaixo)

# 3. (Opcional) Suba o banco com Docker
docker compose up -d

# 4. Gere o client do Prisma e aplique as migrations
npx prisma generate
npx prisma migrate dev

# 5. Rode o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

Outros comandos: `npm run build` (build de produção), `npm start` (servidor
de produção) e `npm run lint`.

## Variáveis de ambiente

Veja o `.env.example` para a lista completa (apenas os nomes, sem valores):

- `JWT_SECRET` — segredo que assina os tokens de login.
- `DATABASE_URL` — conexão usada pelo Prisma nas migrations
  (`prisma7.config.ts`).
- `DATABASE_HOST`, `DATABASE_USER`, `DATABASE_PASSWORD` e `DATABASE_NAME` —
  conexão usada pela aplicação em tempo de execução (`src/lib/prisma.ts`).

O `docker-compose.yml` define as próprias variáveis do banco
(`MYSQL_ROOT_PASSWORD` e `MYSQL_DATABASE`); ajuste os valores lá e no `.env`
para que combinem. Nunca commite o `.env` preenchido.

## Estrutura principal

- `src/app/` — páginas (`/`, `/login`, `/register`, `/dashboard`, `/admin`)
  e rotas de API de autenticação (`src/app/api/auth/`).
- `src/proxy.ts` — protege `/dashboard` e `/admin`; `/admin` exige nível
  `ADMIN`.
- `src/services/` — regras de negócio (usuários).
- `src/lib/` — infraestrutura (Prisma, JWT e hash de senha).
- `prisma/` — schema e migrations do banco.
