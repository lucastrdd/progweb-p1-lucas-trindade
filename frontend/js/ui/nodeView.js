import { el, renderLista, itemComAcoes, ligarAcoes, ligarForm } from './aviso.js';

export function criarNodeView({ salvar, remover, buscar, filtrar }) {
  const lista = document.querySelector('#lista-nodes');
  const elForm = document.querySelector('#form-node');
  const filtro = document.querySelector('#filtro-canvas');
  const form = ligarForm(elForm, salvar);
  filtro.addEventListener('change', () => filtrar(filtro.value));
  ligarAcoes(lista, {
    editar: (id) => form.editar(buscar(id)),
    remover: async (id) => {
      if (confirm('Excluir este node?') && (await remover(id))) form.limparSe(id);
    },
  });

  function preencher(select, canvases, textoInicial, valor = select.value) {
    select.replaceChildren(
      el('option', { value: '', textContent: textoInicial }),
      ...canvases.map((c) => el('option', { value: c.id, textContent: c.titulo })),
    );
    select.value = valor;
    if (select.selectedIndex < 0) select.value = '';
  }

  let canvasesAtuais;
  return {
    render({ canvases, nodes, filtroCanvas }) {
      // Só recria as opções quando a lista de canvases muda.
      if (canvases.status === 'sucesso' && canvases.itens !== canvasesAtuais) {
        canvasesAtuais = canvases.itens;
        preencher(elForm.elements.canvasId, canvasesAtuais, 'Selecione…');
        preencher(filtro, canvasesAtuais, 'Todos os canvases', filtroCanvas);
      }
      renderLista(lista, nodes, 'Nenhum node para este filtro.', (n) => {
        const pai = canvases.itens.find((c) => String(c.id) === String(n.canvasId));
        return itemComAcoes(n.id, n.conteudo, `${pai?.titulo ?? `Canvas ${n.canvasId}`}, posição (${n.posX}, ${n.posY})`);
      });
    },
  };
}
