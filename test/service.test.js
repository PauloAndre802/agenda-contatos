const test = require('node:test');
const assert = require('node:assert');
const { validarContato } = require('../service');

test('rejeita nome vazio', () => {
  const resultado = validarContato({ nome: '', telefone: '99999' }, []);
  assert.strictEqual(resultado.ok, false);
  assert.strictEqual(resultado.mensagem, 'O nome é obrigatório.');
});

test('rejeita telefone duplicado', () => {
  const existentes = [{ nome: 'Ana', telefone: '99999' }];
  const resultado = validarContato({ nome: 'Bia', telefone: '99999' }, existentes);
  assert.strictEqual(resultado.ok, false);
});

test('aceita contato válido', () => {
  const resultado = validarContato({ nome: 'Ana', telefone: '99999' }, []);
  assert.strictEqual(resultado.ok, true);
});