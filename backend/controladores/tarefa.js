const servicoTarefa = require("../servicos/tarefa")

function getTarefas( req, res) {
    res.json(servicoTarefa.listarTarefas())
}

function getTarefa(req, res) {
    const { id } = req.params
    const tarefa = servicoTarefa.buscarTarefa(id)
    if(tarefa) {
        res.json(tarefa)
    } else {
    res.status(404).json({ message: "Tarefa não encontrada" })
 }    
}

function postTarefa(req, res) {
    const {titulo} = req.body
    const nova = servicoTarefa.criarTarefa(titulo)
    res.json(nova)
}

function updateTarefa(req, res) {
  const { id } = req.params
  const { titulo, concluida } = req.body
  const atualizado = servicoTarefa.atualizarTarefa(id, titulo, concluida)
  res.json(atualizado)
}

function deleteTarefa(req, res) {
  const { id } = req.params;
  servicoTarefa.removerTarefa(id);
  res.json({ message: "Tarefa removida" })
}

module.exports = {
  getTarefas,
  getTarefa,
  postTarefa,
  updateTarefa,
  deleteTarefa,
}