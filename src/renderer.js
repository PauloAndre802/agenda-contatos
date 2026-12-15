const form = document.getElementById('form');
const inputNome = document.getElementById('nome');
const inputTelefone = document.getElementById('telefone');
const mensagem = document.getElementById('mensagem');
const lista = document.getElementById('lista');

async function carregarLista() {
  const contatos = await window.api.listar();
  lista.innerHTML = '';
  for (const c of contatos) {
    const li = document.createElement('li');
    li.textContent = `${c.nome} - ${c.telefone}`;
    lista.appendChild(li);
  }
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const resultado = await window.api.adicionar({
    nome: inputNome.value,
    telefone: inputTelefone.value,
  });

  if (!resultado.ok) {
    mensagem.textContent = resultado.mensagem;
    return;
  }

  mensagem.textContent = '';
  inputNome.value = '';
  inputTelefone.value = '';
  await carregarLista();
});

window.api.aoNovoContato(() => inputNome.focus());

carregarLista();