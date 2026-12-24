// MODEL: persistência dos nós (entidade filha de Canvas) em SQLite.
import { db } from "../db.js";

// snake_case no banco, camelCase no JSON da API.
const COLUNAS = `id, canvas_id AS canvasId, pos_x AS posX, pos_y AS posY,
  conteudo, criado_em AS criadoEm`;

export const nodeModel = {
    // Filtro opcional por canvasId (relação 1:N)
    listar({ canvasId } = {}) {
        if (canvasId === undefined) {
            return db.prepare(`SELECT ${COLUNAS} FROM nodes ORDER BY id`).all();
        }
        return db
            .prepare(`SELECT ${COLUNAS} FROM nodes WHERE canvas_id = ? ORDER BY id`)
            .all(canvasId);
    },

    buscarPorId(id) {
        return db.prepare(`SELECT ${COLUNAS} FROM nodes WHERE id = ?`).get(id);
    },

    criar({ canvasId, posX, posY, conteudo }) {
        const r = db
            .prepare(
                "INSERT INTO nodes (canvas_id, pos_x, pos_y, conteudo, criado_em) VALUES (?, ?, ?, ?, ?)",
            )
            .run(canvasId, posX, posY, conteudo, new Date().toISOString());
        return this.buscarPorId(r.lastInsertRowid);
    },

    atualizar(id, dados) {
        const atual = this.buscarPorId(id);
        if (!atual) return undefined;
        const novo = { ...atual, ...dados };
        db.prepare(
            "UPDATE nodes SET canvas_id = ?, pos_x = ?, pos_y = ?, conteudo = ? WHERE id = ?",
        ).run(novo.canvasId, novo.posX, novo.posY, novo.conteudo, id);
        return this.buscarPorId(id);
    },

    remover(id) {
        return db.prepare("DELETE FROM nodes WHERE id = ?").run(id).changes > 0;
    },

    // Usado para exclusão em cascata quando um canvas é removido
    removerPorCanvasId(canvasId) {
        db.prepare("DELETE FROM nodes WHERE canvas_id = ?").run(canvasId);
    },
};
