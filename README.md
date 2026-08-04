# English Progress API

API REST para acompanhamento da progressão do aluno no estudo de língua inglesa.

## Estrutura do projeto

- `src/index.js` - inicializa o servidor Express e configura as rotas.
- `src/routes` - define as rotas da API.
- `src/controllers` - contém os controladores que processam as requisições.
- `src/services` - contém a lógica de negócio e manipula os dados em memória.
- `src/models` - armazena o banco de dados em memória.
- `src/middleware` - middleware de autenticação JWT.
- `src/docs/swagger.json` - documentação OpenAPI / Swagger.

## Dependências

- `express`
- `jsonwebtoken`
- `swagger-ui-express`

## Execução

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor:

```bash
npm start
```

3. Acesse a documentação Swagger:

```
http://localhost:3000/docs
```

## Endpoints

- `POST /auth/login` - autenticação e criação de usuário por email.
- `POST /students` - cadastrar aluno.
- `GET /students/{id}` - consultar aluno.
- `GET /students/{id}/progress` - consultar progresso do aluno.
- `POST /pillars` - cadastrar pilar.
- `GET /pillars/{studentId}` - listar pilares do aluno.
- `POST /goals` - cadastrar meta.
- `GET /goals/{studentId}` - listar metas do aluno.
- `POST /items` - cadastrar item de meta.
- `GET /items/{goalId}` - listar itens de uma meta.
- `POST /actions` - cadastrar ação diária.
- `GET /actions/{itemId}` - listar ações de um item.

## Regras de autenticação

- A API usa JWT no header `Authorization: Bearer <token>`.
- O token é gerado em `POST /auth/login`.
- Os endpoints protegidos exigem o token válido.

## Observações

- Dados são mantidos em memória, sem persistência em disco.
- Não há validação de limite de 6 pilares no código; essa regra pode ser adicionada se necessário.
