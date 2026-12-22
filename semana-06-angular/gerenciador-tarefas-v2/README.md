# Gerenciador de tarefas v2

Aplicação Angular standalone para organizar tarefas, com tema claro/escuro e dados persistidos em uma API local JSON Server.

## Executar

Em um terminal, inicie a API a partir desta pasta:

```bash
npx json-server --watch db.json --port 3333
```

Em outro terminal, inicie o Angular:

```bash
npm install
npm start
```

Acesse `http://localhost:4200`. O primeiro acesso à rota de tarefas abre uma tela de entrada local de demonstração. A API fica disponível em `http://localhost:3333/tasks`.

## Build

```bash
npm run build
```
