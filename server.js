const express = require("express");
const { criarBanco } = require("./database");
const cors = require("cors");

// Inicializando o servidor
const app = express();

// Permite JSON
app.use(express.json());

// Ativando o CORS
app.use(cors());

// =======================
// ROTA PRINCIPAL
// =======================
app.get("/", (req, res) => {
  res.send(`
    <body>
      <h1>ZelaIdoso</h1>
      <h2>Gestão de Atendimentos de Cuidados</h2>
      <p>Endpoint de atendimentos: /atendimentos</p>
    </body>
  `);
});

// =======================
// LISTAR TODOS
// =======================
app.get("/atendimentos", async (req, res) => {
  const db = await criarBanco();

  const listaAtendimentos = await db.all(`SELECT * FROM atendimentos`);

  res.json(listaAtendimentos);
});

// =======================
// BUSCAR POR ID
// =======================
app.get("/atendimentos/:id", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  const atendimento = await db.all(`SELECT * FROM atendimentos WHERE id = ?`, [
    id,
  ]);

  res.json(atendimento);
});

// =======================
// CRIAR NOVO ATENDIMENTO
// =======================
app.post("/atendimentos", async (req, res) => {
  const {
    tipo_atendimento,
    paciente,
    descricao,
    nivel_dependencia,
    nome_cuidadora,
    data_registro,
    hora_registro,
  } = req.body;

  const db = await criarBanco();

  await db.run(
    `INSERT INTO atendimentos
    (tipo_atendimento, paciente, descricao, nivel_dependencia, nome_cuidadora, data_registro, hora_registro)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      tipo_atendimento,
      paciente,
      descricao,
      nivel_dependencia,
      nome_cuidadora,
      data_registro,
      hora_registro,
    ],
  );

  res.send(`Atendimento de ${tipo_atendimento} registrado para ${paciente}`);
});

// =======================
// ATUALIZAR ATENDIMENTO
// =======================
app.put("/atendimentos/:id", async (req, res) => {
  const { id } = req.params;

  const { descricao, nivel_dependencia, status_atendimento } = req.body;

  const db = await criarBanco();

  await db.run(
    `UPDATE atendimentos 
     SET descricao = ?, nivel_dependencia = ?, status_atendimento = ?
     WHERE id = ?`,
    [descricao, nivel_dependencia, status_atendimento, id],
  );

  res.send(`Atendimento ${id} atualizado com sucesso!`);
});

// =======================
// REMOVER ATENDIMENTO
// =======================
app.delete("/atendimentos/:id", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  await db.run(`DELETE FROM atendimentos WHERE id = ?`, [id]);

  res.send(`Atendimento ${id} removido com sucesso!`);
});

// =======================
// SERVIDOR
// =======================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
