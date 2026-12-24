// Utilitários de interface compartilhados pelas views.
export function el(tag, props = {}, ...filhos) {
  const no = Object.assign(document.createElement(tag), props);
  no.append(...filhos);
  return no;
}

export function mostrarAviso(mensagem, tipo = 'success') {
  document.querySelector('#aviso').replaceChildren(
    el('div', { className: `alert alert-${tipo}`, role: 'alert', textContent: mensagem }),
  );
}

// Os 4 estados: carregando, erro, vazio e sucesso.
export function renderLista(alvo, { status, itens, erro }, textoVazio, criarLinha) {
  const linha = (texto, classe = '') =>
    el('li', { className: `list-group-item ${classe}`, textContent: texto });
  if (status === 'carregando') alvo.replaceChildren(linha('Carregando…', 'text-body-secondary'));
  else if (status === 'erro') alvo.replaceChildren(linha(erro, 'list-group-item-danger'));
  else if (itens.length === 0) alvo.replaceChildren(linha(textoVazio, 'text-body-secondary'));
  else alvo.replaceChildren(...itens.map(criarLinha));
}

export function itemComAcoes(id, titulo, detalhe) {
  const botao = (acao, texto, cor) => {
    const b = el('button', { type: 'button', className: `btn btn-sm btn-outline-${cor}`, textContent: texto });
    b.dataset.acao = acao;
    b.dataset.id = id;
    return b;
  };
  return el('li', { className: 'list-group-item d-flex gap-2 align-items-center' },
    el('div', { className: 'me-auto text-break' },
      el('strong', { textContent: titulo }),
      el('div', { className: 'small text-body-secondary', textContent: detalhe })),
    botao('editar', 'Editar', 'primary'),
    botao('remover', 'Excluir', 'danger'));
}

export function ligarAcoes(alvo, acoes) {
  alvo.addEventListener('click', (e) => {
    const botao = e.target.closest('button[data-acao]');
    if (botao) acoes[botao.dataset.acao]?.(botao.dataset.id);
  });
}

export function ligarForm(form, salvar) {
  let idEdicao = null;
  const enviar = form.querySelector('[type="submit"]');
  const limpar = () => {
    idEdicao = null;
    form.reset();
    enviar.textContent = 'Criar';
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    enviar.disabled = true;
    const ok = await salvar(idEdicao, Object.fromEntries(new FormData(form)));
    enviar.disabled = false;
    if (ok) limpar();
  });
  form.querySelector('[type="reset"]').addEventListener('click', (e) => {
    e.preventDefault();
    limpar();
  });
  return {
    editar(item) {
      idEdicao = item.id;
      for (const campo of form.elements) if (campo.name) campo.value = item[campo.name] ?? '';
      enviar.textContent = 'Salvar';
      form.scrollIntoView({ block: 'nearest' });
    },
    limparSe(id) {
      if (String(idEdicao) === String(id)) limpar();
    },
  };
}
