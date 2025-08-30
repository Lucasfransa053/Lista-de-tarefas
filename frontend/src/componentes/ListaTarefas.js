import React from "react";
import Botao from "./Botao";

function ListaTarefas({ tarefas, onToggle, onDelete, onEdit }) {
  return (
    <ul>
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "10px",
            padding: "8px",
            background: "#f9f9f9",
            borderRadius: "8px"
          }}
        >
          <span
            style={{
              textDecoration: tarefa.concluida ? "line-through" : "none",
              flex: 1
            }}
          >
            {tarefa.titulo}
          </span>
          <div>
            <Botao onClick={() => onToggle(tarefa)}>✔</Botao>
            <Botao onClick={() => onEdit(tarefa)} style={{ marginLeft: "5px" }}>✏</Botao>
            <Botao onClick={() => onDelete(tarefa.id)} style={{ marginLeft: "5px" }}>
              🗑
            </Botao>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaTarefas;
