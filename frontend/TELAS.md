# Testes de tela (S4)

Preencha a última coluna com ✅ ou ❌ ao executar.

| # | Cenário | Passos | Resultado esperado | OK? |
|---|---|---|---|---|
| 1 | Carregando | DevTools > Network > 3G lento e recarregar | “Carregando…” nas duas listas | |
| 2 | Erro | Parar o backend e recarregar | Mensagem de API inacessível nas listas | |
| 3 | Vazio | Base sem registros | Mensagem de lista vazia | |
| 4 | Sucesso | Criar canvas e node | Itens listados e aviso verde | |
| 5 | Validação canvas | Título só com espaços ou largura 0 | Aviso vermelho, nenhum request | |
| 6 | Validação node | Sem canvas, posX vazio ou conteúdo vazio | Aviso vermelho, nenhum request | |
| 7 | 422 | Abrir duas abas, excluir o canvas na aba A e criar node com ele na aba B | Aviso com erro 422 | |
| 8 | 409 | Excluir canvas com nodes (se o backend bloquear) | Aviso com erro 409. Se houver cascata, os nodes somem | |
| 9 | XSS | Conteúdo `<img src=x onerror=alert(1)>` | Aparece como texto, sem alerta | |
| 10 | 1:N no select | Criar, renomear e excluir canvas | Os dois selects e a lista de nodes atualizam | |
| 11 | Filtro | Escolher um canvas no filtro | `GET /nodes?canvasId=<id>` e só os nodes dele | |
| 12 | Editar e excluir node | Usar os botões do item | PUT retorna 200; DELETE remove da lista | |
| 13 | CORS | Abrir em `localhost:5500` e `127.0.0.1:5500` | Sem erro de CORS no console | |
