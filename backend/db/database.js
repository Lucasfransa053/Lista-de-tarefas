const Database = require("better-sqlite3")

const db = new Database("tarefas.db")

// Criar tabela se não existir
db.prepare(`
    CREATE TABLE IF NOT EXISTS tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    concluida INTEGER DEFAULT 0
    )
`).run()

module.exports = db