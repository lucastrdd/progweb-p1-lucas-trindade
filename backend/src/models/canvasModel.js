// MODEL: persistência em SQLite. Mesmo contrato da versão em memória.
import { db } from "../db.js";

const COLUNAS = "id, titulo, largura, altura, criado_em AS criadoEm";

export const canvasModel = {
    listar() {
        return db.prepare(`SELECT ${COLUNAS} FROM canvases ORDER BY id`).all();
    },

    buscarPorId(id) {
        return db.prepare(`SELECT ${COLUNAS} FROM canvases WHERE id = ?`).get(id);
    },

    criar({ titulo, largura, altura }) {
        const r = db
            .prepare(
                "INSERT INTO canvases (titulo, largura, altura, criado_em) VALUES (?, ?, ?, ?)",
            )
            .run(titulo, largura, altura, new Date().toISOString());
        return this.buscarPorId(r.lastInsertRowid);
    },

    atualizar(id, dados) {
        const atual = this.buscarPorId(id);
        if (!atual) return undefined;
        const novo = { ...atual, ...dados };
        db.prepare(
            "UPDATE canvases SET titulo = ?, largura = ?, altura = ? WHERE id = ?",
        ).run(novo.titulo, novo.largura, novo.altura, id);
        return this.buscarPorId(id);
    },

    remover(id) {
        return db.prepare("DELETE FROM canvases WHERE id = ?").run(id).changes > 0;
    },
};
