# Semana 06 Angular

Capacitação da semana 06 sobre Angular.

- Aplicação de gerenciamento de tarefas desenvolvida em [gerenciador-tarefas-v2/](.).
- Branch `semana-06-angular` criada. [Ver todos os commits](https://github.com/pedrocorsini/capacitacao-asimov-corsini/commits/semana-06-angular/).
- Cadastro, edição, mudança de status e remoção de tarefas.
- Organização em colunas e filtros por status e prioridade.
- Visão de prazos agrupada em atrasadas, hoje, próximos 7 dias, mais adiante e sem prazo.
- Formulário reativo com validação do título.
- Persistência dos dados em API local com JSON Server.
- Tema claro e escuro com preferência salva no navegador.
- Rotas lazy, guard de acesso e interceptor HTTP.
- Interface com Tailwind CSS v4 e design da semana 05.

## Gerenciador de tarefas

A aplicação organiza as tarefas nas colunas Pendente, Em Andamento e Concluída. Cada tarefa tem título, descrição opcional, prioridade e prazo opcional. Os cards permitem editar, avançar o status e remover tarefas. A lista também exibe o total de tarefas, as tarefas em aberto e as concluídas.

A rota `/tarefas` apresenta o quadro e o formulário. A rota `/tarefas/:id` mostra os detalhes de uma tarefa, e `/prazos` organiza as tarefas abertas pela data de vencimento. O acesso às rotas de tarefas passa por uma tela local de demonstração, sem autenticação por senha.

O Angular acessa `http://localhost:3333/tasks`. Os dados iniciais e as alterações ficam no arquivo `db.json`, servido pelo JSON Server. A aplicação mantém o visual da semana 05, com Archivo, Instrument Serif, JetBrains Mono e os temas escuro e claro inspirados no portfolio da semana 04.

### Como executar localmente

Com Node.js e npm instalados, execute os comandos a partir da raiz do repositório. Inicie a API em um terminal:

```bash
cd semana-06-angular/gerenciador-tarefas-v2
npm ci
npx json-server --watch db.json --port 3333
```

Em outro terminal, inicie o Angular:

```bash
cd semana-06-angular/gerenciador-tarefas-v2
npm start
```

Acesse [`http://localhost:4200/`](http://localhost:4200/). A API fica disponível em [`http://localhost:3333/tasks`](http://localhost:3333/tasks).

### Build

Na pasta `gerenciador-tarefas-v2/`, execute:

```bash
npm run build
```

O build de produção é gerado em `dist/`.

## Tecnologias utilizadas

| Tecnologia        | Aplicação                                                                 |
| ----------------- | ------------------------------------------------------------------------- |
| Angular           | Componentes standalone, rotas lazy e formulários reativos                 |
| TypeScript        | Modelos, serviços e componentes tipados                                   |
| Tailwind CSS v4   | Estilização, layout responsivo e tokens de tema                           |
| Angular Router    | Navegação e proteção das rotas de tarefas                                 |
| HttpClient e RxJS | Comunicação com a API e tratamento das requisições                        |
| Signals           | Estado de tarefas, carregamento, erro e tema                              |
| JSON Server       | API local para listar e alterar tarefas                                   |
| `localStorage`    | Persistência da preferência de tema e liberação de acesso de demonstração |
| Angular CLI       | Servidor de desenvolvimento e build                                       |
