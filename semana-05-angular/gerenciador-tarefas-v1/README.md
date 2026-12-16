# Semana 05 Angular

Capacitação da semana 05 sobre Angular.

- Aplicação Angular de gerenciamento de tarefas desenvolvida neste projeto.
- Branch `semana-05-angular` criada. [Ver todos os commits](https://github.com/pedrocorsini/capacitacao-asimov-corsini/commits/semana-05-angular/).
- Cadastro, edição, conclusão e remoção de tarefas.
- Organização por status e filtros por status e prioridade.
- Página de detalhe com rota própria para cada tarefa.
- Persistência dos dados no navegador com `localStorage`.
- Interface responsiva com Tailwind CSS v4 e tokens do design system.
- Componentes standalone reutilizáveis com `@Input` e `@Output`.
- Uso de signals, control flow (`@if`/`@for`) e pipes.

## Gerenciador de tarefas

A aplicação organiza as tarefas nas colunas Pendentes, Em andamento e Concluídas. Cada tarefa possui título obrigatório, descrição opcional, status, prioridade e prazo opcional. A data de criação é exibida no card.

O formulário permite cadastrar e editar tarefas. A ação principal avança o status entre Pendente, Em andamento e Concluída, enquanto os filtros de status e prioridade podem ser combinados. A remoção é feita diretamente pelo card.

A rota `/tarefas` exibe o quadro e o formulário; `/tarefas/:id` apresenta os detalhes da tarefa. As tarefas são salvas no `localStorage`, mantendo os dados após recarregar a página.

O layout segue o design system da semana 04, com paleta escura, acentos em cobre, tipografia Archivo, Instrument Serif e JetBrains Mono e tokens integrados ao Tailwind CSS v4.

### Como executar localmente

Com Node.js e npm instalados, execute os comandos a partir da raiz do repositório.

```bash
cd semana-05-angular/gerenciador-tarefas-v1
npm ci
npm start
```

Acesse [`http://localhost:4200/`](http://localhost:4200/). A aplicação recarrega automaticamente ao alterar os arquivos.

### Build e testes

Ainda na pasta do projeto, execute:

```bash
npm run build
npm test
```

O build de produção é gerado em `dist/`. Os testes unitários utilizam o Vitest.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| Angular | Componentes standalone, signals, rotas, formulários e comunicação com `@Input`/`@Output` |
| TypeScript | Modelos de tarefa, tipagem do serviço e dos componentes |
| Tailwind CSS v4 | Estilização, layout responsivo e tokens do design system |
| Angular Router | Navegação entre a lista e o detalhe da tarefa |
| `localStorage` | Persistência das tarefas no navegador |
| Vitest | Testes unitários |
| Angular CLI | Criação do projeto, servidor de desenvolvimento e build |
