import { renderLista, itemComAcoes, ligarAcoes, ligarForm } from './aviso.js';

export function criarCanvasView({ salvar, remover, buscar }) {
  const lista = document.querySelector('#lista-canvases');
  const form = ligarForm(document.querySelector('#form-canvas'), salvar);
  ligarAcoes(lista, {
    editar: (id) => form.editar(buscar(id)),
    remover: async (id) => {
      if (confirm('Excluir este canvas?') && (await remover(id))) form.limparSe(id);
    },
  });
  return {
    render: ({ canvases }) =>
      renderLista(lista, canvases, 'Nenhum canvas ainda. Crie o primeiro no formulário.',
        (c) => itemComAcoes(c.id, c.titulo, `${c.largura} × ${c.altura} px`)),
  };
}
