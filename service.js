function validarContato(novo, contatos) {
  if (!novo.nome || !novo.nome.trim()) {
    return { ok: false, mensagem: 'O nome é obrigatório.' };
  }
  if (contatos.some(c => c.telefone === novo.telefone)) {
    return { ok: false, mensagem: 'Já existe um contato com esse telefone.' };
  }
  return { ok: true };
}

module.exports = { validarContato };