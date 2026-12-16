# 📇 Agenda de Contatos

Aplicativo desktop feito com **Electron** para cadastrar e consultar contatos, com validação de dados e persistência em arquivo JSON.

Atividade de reposição da disciplina de **Programação Desktop**, IFMA Campus Grajaú (Tecnologia em Análise e Desenvolvimento de Sistemas).

![Tela da Agenda de Contatos](docs/tela.png)

## ✨ Funcionalidades

- Formulário de cadastro (nome e telefone) com a lista de contatos na mesma tela
- Validação de regras de negócio:
  - o **nome é obrigatório**
  - **não pode haver dois contatos com o mesmo telefone**
- Mensagem de erro exibida na própria tela quando uma regra é quebrada
- Dados salvos em JSON: a lista continua lá ao fechar e abrir o app
- Menu nativo com atalhos:

| Ação | Atalho |
|---|---|
| Novo contato (foca o campo de nome) | `Ctrl+N` |
| Ferramentas de desenvolvedor | `Ctrl+Shift+I` |
| Recarregar a tela | `Ctrl+R` |
| Sair | `Ctrl+Q` |

> No macOS, use `Cmd` no lugar de `Ctrl`.

## 🚀 Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) instalado.

```bash
git clone https://github.com/PauloAndre802/agenda-contatos.git
cd agenda-contatos
npm install
npm start
```

## 🧪 Testes

Os testes das regras do service usam o runner nativo `node:test`:

```bash
npm test
```

## 🗂️ Estrutura do projeto

```
agenda-contatos/
├── package.json
├── .gitignore
├── README.md
├── main.js          # janela, menu, ipcMain.handle
├── preload.js       # contextBridge -> window.api
├── service.js       # regras de negócio
├── repositorio.js   # ler/gravar o JSON
├── docs/
│   └── tela.png     # print do app
├── src/
│   ├── index.html
│   ├── renderer.js
│   └── style.css
└── test/
    └── service.test.js
```

## 🔄 Caminho de um cadastro

```
Tela (renderer.js)
   │  window.api.adicionar(contato)
   ▼
preload.js
   │  ipcRenderer.invoke('contatos:adicionar')
   ▼
main.js
   │  ipcMain.handle → lê a lista atual
   ▼
service.js
   │  validarContato() → { ok, mensagem }
   ▼
repositorio.js
   │  salvar(contatos)
   ▼
contatos.json (pasta userData)
```

A resposta (`{ ok: true }` ou `{ ok: false, mensagem }`) volta pelo mesmo caminho até a tela.

## 💾 Onde os dados ficam

Em `contatos.json`, dentro da pasta `userData` do Electron (`app.getPath('userData')`). No Windows, fica em algo como `%APPDATA%\agenda_contatos`.

## 🛠️ Tecnologias

- [Electron](https://www.electronjs.org/)
- JavaScript (Node.js)
- HTML e CSS
- `node:test` para os testes

## 👤 Autor

**Paulo André** — [@PauloAndre802](https://github.com/PauloAndre802)
