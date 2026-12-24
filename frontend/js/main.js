import { criarStore } from './state/store.js';
import { canvasService } from './services/canvasService.js';
import { nodeService } from './services/nodeService.js';
import { criarCanvasView } from './ui/canvasView.js';
import { criarNodeView } from './ui/nodeView.js';
import { mostrarAviso } from './ui/aviso.js';

const carregando = () => ({ status: 'carregando', itens: [] });
const sucesso = (itens) => ({ status: 'sucesso', itens });
const falha = (e) => ({ status: 'erro', itens: [], erro: e.message });

const store = criarStore({ canvases: carregando(), nodes: carregando(), filtroCanvas: '' });

let ultimoPedido = 0; // descarta respostas antigas ao trocar o filtro rapidamente

async function carregarNodes() {
  const pedido = ++ultimoPedido;
  store.set({ nodes: carregando() });
  let nodes;
  try {
    nodes = sucesso(await nodeService.listar(store.get().filtroCanvas));
  } catch (e) {
    nodes = falha(e);
  }
  if (pedido === ultimoPedido) store.set({ nodes });
}

async function carregarTudo() {
  store.set({ canvases: carregando() });
  try {
    const itens = await canvasService.listar();
    const atual = store.get().filtroCanvas;
    const existe = itens.some((c) => String(c.id) === atual);
    store.set({ canvases: sucesso(itens), filtroCanvas: existe ? atual : '' });
  } catch (e) {
    store.set({ canvases: falha(e) });
  }
  await carregarNodes();
}

async function executar(operacao, mensagem, recarregar) {
  try {
    await operacao();
    mostrarAviso(mensagem);
    await recarregar();
    return true;
  } catch (e) {
    mostrarAviso(e.message, 'danger');
    return false;
  }
}

const buscar = (chave) => (id) => store.get()[chave].itens.find((i) => String(i.id) === id);

const canvasView = criarCanvasView({
  buscar: buscar('canvases'),
  salvar: (id, d) => executar(() => canvasService.salvar(id, d), 'Canvas salvo.', carregarTudo),
  remover: (id) => executar(() => canvasService.remover(id), 'Canvas excluído.', carregarTudo),
});
const nodeView = criarNodeView({
  buscar: buscar('nodes'),
  salvar: (id, d) => executar(() => nodeService.salvar(id, d), 'Node salvo.', carregarNodes),
  remover: (id) => executar(() => nodeService.remover(id), 'Node excluído.', carregarNodes),
  filtrar: (filtroCanvas) => {
    store.set({ filtroCanvas });
    carregarNodes();
  },
});

store.assinar(canvasView.render);
store.assinar(nodeView.render);
carregarTudo();
