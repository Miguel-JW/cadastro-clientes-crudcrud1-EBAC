// ── Validação ─────────────────────────────────

export const validarNome = nome =>
  nome.trim().length >= 2
    ? null
    : 'O nome deve ter pelo menos 2 caracteres.';

export const validarEmail = email =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? null
    : 'Informe um e-mail válido.';

export function validarFormulario(nome, email) {
  return {
    nome:  validarNome(nome),
    email: validarEmail(email),
  };
}

export const formularioValido = erros =>
  Object.values(erros).every(e => e === null);

// ── Feedback visual ───────────────────────────

export function exibirMensagem(elementoId, texto, tipo = 'sucesso', duracao = 3000) {
  const el = document.getElementById(elementoId);
  if (!el) return;
  el.textContent = texto;
  el.className   = tipo;
  setTimeout(() => {
    el.textContent = '';
    el.className   = '';
  }, duracao);
}

export function exibirErroCampo(elementoId, texto) {
  const el = document.getElementById(elementoId);
  if (el) el.textContent = texto ?? '';
}

export function limparErrosCampos(...ids) {
  ids.forEach(id => exibirErroCampo(id, ''));
}

// ── DOM helpers ───────────────────────────────

export const $ = id => document.getElementById(id);

export function criarElemento(tag, { className, innerHTML, title } = {}) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (innerHTML) el.innerHTML = innerHTML;
  if (title)     el.title     = title;
  return el;
}
