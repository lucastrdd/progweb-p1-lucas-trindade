import { DatabaseSync } from "node:sqlite";

// O banco é um arquivo; DB_FILE permite trocar o caminho no deploy.
export const db = new DatabaseSync(process.env.DB_FILE ?? "banco.db");

// No SQLite a checagem de chave estrangeira vem desligada.
db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
  CREATE TABLE IF NOT EXISTS canvases (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo    TEXT NOT NULL,
    largura   REAL NOT NULL,
    altura    REAL NOT NULL,
    criado_em TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS nodes (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    canvas_id INTEGER NOT NULL REFERENCES canvases(id) ON DELETE CASCADE,
    pos_x     REAL NOT NULL,
    pos_y     REAL NOT NULL,
    conteudo  TEXT NOT NULL,
    criado_em TEXT NOT NULL
  );
`);
