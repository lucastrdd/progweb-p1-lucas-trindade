import { api } from '../api.js';

function validar({ titulo = '', largura = '', altura = '' }) {
  const limpo = { titulo: titulo.trim(), largura: Number(largura), altura: Number(altura) };
  if (!limpo.titulo || limpo.titulo.length > 100) throw new Error('O título deve ter de 1 a 100 caracteres.');
  for (const campo of ['largura', 'altura']) {
    if (!Number.isInteger(limpo[campo]) || limpo[campo] <= 0) {
      throw new Error(`O campo ${campo} deve ser um inteiro maior que zero.`);
    }
  }
  return limpo;
}

export const canvasService = {
  listar: () => api.get('/canvases'),
  async salvar(id, dados) {
    const corpo = validar(dados);
    return id == null ? api.post('/canvases', corpo) : api.put(`/canvases/${id}`, corpo);
  },
  remover: (id) => api.del(`/canvases/${id}`),
};
