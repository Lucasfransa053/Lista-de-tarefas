import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000"
});

export const listarTarefas = () => api.get("/tarefas");
export const criarTarefa = (titulo) => api.post("/tarefas", { titulo });
export const atualizarTarefa = (id, titulo, concluida) =>
  api.put(`/tarefas/${id}`, { titulo, concluida });
export const removerTarefa = (id) => api.delete(`/tarefas/${id}`);
