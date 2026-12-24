import { api } from '../api.js';

function validar({ canvasId = '', posX = '', posY = '', conteudo = '' }) {
  if (!canvasId) throw new Error('Selecione um canvas.');
  if ([posX, posY].some((v) => String(v).trim() === '' || !Number.isFinite(Number(v)))) {
    throw new Error('Informe números válidos para as posições X e Y.');
  }
  const texto = conteudo.trim();
  if (!texto || texto.length > 500) throw new Error('O conteúdo deve ter de 1 a 500 caracteres.');
  return {
    // Mantém o tipo do id usado pelo backend (numérico ou texto).
    canvasId: /^\d+$/.test(canvasId) ? Number(canvasId) : canvasId,
    posX: Number(posX),
    posY: Number(posY),
    conteudo: texto,
  };
}

export const nodeService = {
  listar: (canvasId) => api.get(canvasId ? `/nodes?canvasId=${encodeURIComponent(canvasId)}` : '/nodes'),
  async salvar(id, dados) {
    const corpo = validar(dados);
    return id == null ? api.post('/nodes', corpo) : api.put(`/nodes/${id}`, corpo);
  },
  remover: (id) => api.del(`/nodes/${id}`),
};
