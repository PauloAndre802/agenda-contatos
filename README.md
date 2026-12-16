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
Os comandos a seguir são efetuados para poder fazer usos da aplicação e assim como testes,
instalações necessárias essenciais. 

```bash
npm install
npm start
```

## Testes
Esse comando é executado para aplicar tetes via node:assert para verificaçaõ das regras
ou validações de regras nescesssárias.

```bash
npm test
```

## Estrutura
A estruturação de pastas seguir o padrão do Electron.js, fazendo uso de fluxo nescessários
pra funcionamento e somente o que nescessita para seus funcionamento.

agenda-contatos/
├── package.json
├── main.js          // janela, menu, ipcMain.handle
├── preload.js       // contextBridge -> window.api
├── service.js       // regras de negócio
├── repositorio.js   // ler/gravar o JSON
├── src/
│   ├── index.html
│   └── renderer.js
└── test/
    └── service.test.js
    
Sendo mais específicos em descrição de cada arquivos a seguir:   
- `main.js`: janela, menu e handlers IPC
- `preload.js`: expõe `window.api` com contextBridge
- `service.js`: regras de negócio
- `repositorio.js`: leitura e gravação do JSON
- `src/`: tela (HTML e renderer)
- `test/`: testes com node:test
