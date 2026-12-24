import { API_URL } from './config.js';

async function pedir(caminho, { method = 'GET', corpo } = {}) {
  let resp;
  try {
    resp = await fetch(`${API_URL}${caminho}`, {
      method,
      headers: corpo ? { 'Content-Type': 'application/json' } : {},
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    throw new Error(`Não foi possível acessar a API em ${API_URL}. Verifique se ela está no ar e se o CORS está habilitado.`);
  }
  if (resp.status === 204) return null;
  const dados = await resp.json().catch(() => null);
  if (!resp.ok) {
    const msg = dados?.erro ?? dados?.error ?? dados?.mensagem ?? dados?.message ?? 'Falha na requisição';
    const erro = new Error(`Erro ${resp.status}: ${typeof msg === 'string' ? msg : msg.message ?? JSON.stringify(msg)}`);
    erro.status = resp.status;
    throw erro;
  }
  return dados;
}

export const api = {
  get: (c) => pedir(c),
  post: (c, corpo) => pedir(c, { method: 'POST', corpo }),
  put: (c, corpo) => pedir(c, { method: 'PUT', corpo }),
  del: (c) => pedir(c, { method: 'DELETE' }),
};
