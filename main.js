const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const repositorio = require('./repositorio');
const { validarContato } = require('./service');

let janela;

function criarJanela() {
  janela = new BrowserWindow({
    width: 600,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  janela.loadFile(path.join(__dirname, 'src', 'index.html'));
}

function criarMenu() {
  const template = [
    {
      label: 'Arquivo',
      submenu: [
        {
          label: 'Novo contato',
          accelerator: 'CmdOrCtrl+N',
          click: () => janela.webContents.send('novo-contato'),
        },
        { type: 'separator' },
        { role: 'quit', label: 'Sair' },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

ipcMain.handle('contatos:listar', () => repositorio.listar());

ipcMain.handle('contatos:adicionar', (evento, novo) => {
  const contatos = repositorio.listar();
  const resultado = validarContato(novo, contatos);
  if (!resultado.ok) return resultado;

  contatos.push({ nome: novo.nome.trim(), telefone: novo.telefone });
  repositorio.salvar(contatos);
  return { ok: true };
});

app.whenReady().then(() => {
  criarJanela();
  criarMenu();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});