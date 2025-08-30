import React, { useState, useEffect } from "react";
import Input from "../componentes/Input";
import Botao from "../componentes/Botao";
import ListaTarefas from "../componentes/ListaTarefas";
import {
  listarTarefas,
  criarTarefa,
  atualizarTarefa,
  removerTarefa
} from "../servicos/tarefasAPI";

function Home() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [editando, setEditando] = useState(null); // guarda tarefa que está sendo editada
  const [filtro, setFiltro] = useState("todas"); // todas | pendentes | concluidas

  useEffect(() => {
    listarTarefas().then((res) => setTarefas(res.data));
  }, []);

  const adicionarOuEditar = async () => {
    if (!titulo.trim()) {
      alert("Digite uma tarefa válida!");
      return;
    }

    if (editando) {
      // edição
      const res = await atualizarTarefa(editando.id, titulo, editando.concluida);
      setTarefas(tarefas.map(t => t.id === editando.id ? res.data : t));
      setEditando(null);
    } else {
      // criação
      const res = await criarTarefa(titulo);
      setTarefas([...tarefas, res.data]);
    }

    setTitulo("");
  };

  const toggleConcluida = async (tarefa) => {
    const res = await atualizarTarefa(tarefa.id, tarefa.titulo, !tarefa.concluida);
    setTarefas(tarefas.map(t => t.id === tarefa.id ? res.data : t));
  };

  const editar = (tarefa) => {
    setTitulo(tarefa.titulo);
    setEditando(tarefa);
  };

  const deletar = async (id) => {
    await removerTarefa(id);
    setTarefas(tarefas.filter(t => t.id !== id));
  };

  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "pendentes") return !t.concluida;
    if (filtro === "concluidas") return t.concluida;
    return true;
  });

  return (
    <div style={{
      maxWidth: "500px",
      margin: "50px auto",
      padding: "20px",
      background: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <h1 style={{ textAlign: "center" }}>Lista de Tarefas</h1>

      {/* Input e botão */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
        <Input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Digite sua tarefa..."
        />
        <Botao onClick={adicionarOuEditar}>
          {editando ? "Salvar" : "Adicionar"}
        </Botao>
      </div>

      {/* Filtros */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <Botao onClick={() => setFiltro("todas")}>Todas</Botao>
        <Botao onClick={() => setFiltro("pendentes")} style={{ marginLeft: "5px" }}>
          Pendentes
        </Botao>
        <Botao onClick={() => setFiltro("concluidas")} style={{ marginLeft: "5px" }}>
          Concluídas
        </Botao>
      </div>

      {/* Lista de tarefas */}
      <ListaTarefas
        tarefas={tarefasFiltradas}
        onToggle={toggleConcluida}
        onDelete={deletar}
        onEdit={editar}
      />
    </div>
  );
}

export default Home;
