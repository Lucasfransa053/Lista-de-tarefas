const express = require("express")
const cors = require("cors")
const tarefaRoutes = require("./rotas/tarefa")

const app = express()
app.use(cors())
app.use(express.json())


app.use("/tarefas", tarefaRoutes)



app.get("/",(req, res) => {
    res.send("API de Tarefas rodando")
})


const PORT = 5000
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`))


