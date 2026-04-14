const express = require('express');
const app = express();

app.use(express.json());

let tarefas = [
  { id: 1, nome: "Estudar", concluida: false }
];

// GET - listar tarefas
app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

// POST - criar tarefa
app.post('/tarefas', (req, res) => {
  const nova = {
    id: tarefas.length + 1,
    nome: req.body.nome,
    concluida: false
  };
  tarefas.push(nova);
  res.json(nova);
});

// PUT - atualizar tarefa
app.put('/tarefas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tarefa = tarefas.find(t => t.id === id);

  if (tarefa) {
    tarefa.nome = req.body.nome || tarefa.nome;
    tarefa.concluida = req.body.concluida ?? tarefa.concluida;
    res.json(tarefa);
  } else {
    res.status(404).json({ erro: "Tarefa não encontrada" });
  }
});

// DELETE - remover tarefa
app.delete('/tarefas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  tarefas = tarefas.filter(t => t.id !== id);
  res.json({ mensagem: "Removida com sucesso" });
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});