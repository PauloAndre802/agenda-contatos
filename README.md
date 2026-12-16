# Agenda de Contatos

Aplicativo desktop feito com Electron para cadastrar e listar contatos.
Como forma de praticar e replicar os assuntos desenvolvidos em sala do curso 
Análise e Desenvolvimento de Sistemas.

## Funcionalidades

- Cadastro de contatos (nome e telefone)
- Validação: nome obrigatório e telefone único
- Dados salvos em JSON na pasta `userData`, então a lista continua ao reabrir o app
- Menu "Novo contato" com atalho Ctrl+N (Cmd+N no Mac)

## Como rodar

```bash
npm install
npm start
```

## Testes

```bash
npm test
```

## Estrutura

- `main.js`: janela, menu e handlers IPC
- `preload.js`: expõe `window.api` com contextBridge
- `service.js`: regras de negócio
- `repositorio.js`: leitura e gravação do JSON
- `src/`: tela (HTML e renderer)
- `test/`: testes com node:test
