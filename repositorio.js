const fs = require('fs');
const path = require('path');
const { app } = require('electron');

function caminhoArquivo() {
  return path.join(app.getPath('userData'), 'contatos.json');
}

function listar() {
  try {
    const texto = fs.readFileSync(caminhoArquivo(), 'utf-8');
    return JSON.parse(texto);
  } catch (erro) {
    return [];
  }
}

function salvar(contatos) {
  fs.writeFileSync(caminhoArquivo(), JSON.stringify(contatos, null, 2), 'utf-8');
}

module.exports = { listar, salvar };