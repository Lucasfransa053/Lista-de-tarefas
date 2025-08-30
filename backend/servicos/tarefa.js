const db = require("../db/database");

function listarTarefas() {
    return db.prepare("SELECT * FROM tarefas").all()
}


function buscarTarefa(id){
    return db.prepare("SELECT * FROM tarefas WHERE id = ?").get(id)
}

function criarTarefa(titulo) {
    const stmt = db.prepare("INSERT INTO tarefas (titulo, concluida) VALUES (?, ?)")
    const result = stmt.run(titulo, 0)
    return buscarTarefa(result.lastInsertRowid)
}

function atualizarTarefa(id, titulo, concluida) {
   db.prepare("UPDATE tarefas SET titulo = ?, concluida = ? WHERE id = ?")
   .run(titulo, concluida ? 1 : 0, id)

    return buscarTarefa(id)
}

function removerTarefa(id) {
    db.prepare("DELETE FROM tarefas WHERE id = ?").run(id)
}

module.exports = {
    listarTarefas,
    buscarTarefa,
    criarTarefa,
    atualizarTarefa,
    removerTarefa,
}