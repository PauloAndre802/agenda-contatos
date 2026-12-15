const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  listar: () => ipcRenderer.invoke('contatos:listar'),
  adicionar: (contato) => ipcRenderer.invoke('contatos:adicionar', contato),
  aoNovoContato: (callback) => ipcRenderer.on('novo-contato', () => callback()),
});