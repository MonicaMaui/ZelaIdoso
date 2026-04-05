const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

// Função assíncrona para criar o banco
const criarBanco = async () => {
  const db = await open({
    filename: "./database.db",
    driver: sqlite3.Database,
  });

  // Criando a tabela de atendimentos
  await db.exec(`
    CREATE TABLE IF NOT EXISTS atendimentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo_atendimento TEXT,
      paciente TEXT,
      descricao TEXT,
      nivel_dependencia TEXT,
      nome_cuidadora TEXT,
      data_registro TEXT,
      hora_registro TEXT,
      status_atendimento TEXT DEFAULT 'Realizado'
    )
  `);

  // =========================
  // CREATE (INSERT)
  // =========================

  const checagem = await db.get(`SELECT COUNT(*) AS total FROM atendimentos`);

  if (checagem.total === 0) {
    await db.exec(`
      INSERT INTO atendimentos 
      (tipo_atendimento, paciente, descricao, nivel_dependencia, nome_cuidadora, data_registro, hora_registro)
      VALUES 
       
       ('Alongamento', 'Dona Geni', 'Auxílio nos exercícios', 'Média', 'Ana Cuidadora', '01/04/2026', '08:30'),
       ('Medir Glicose', 'Seu Moraes', 'Auxílio no banho', 'Baixaa', 'Ana Cuidadora', '01/04/2026', '10:00'),
      ('Higiene', 'Dona Maria', 'Auxílio no banho', 'Alta', 'Ana Cuidadora', '01/04/2026', '09:00'),
      ('Medicação', 'Seu João', 'Administração de remédio', 'Média', 'Ana Cuidadora', '01/04/2026', '10:40'),
      ('Alimentação', 'Dona Clara', 'Preparação do almoço', 'Baixa', 'Ana Cuidadora', '01/04/2026', '12:00');
    `);
  }

  console.log(`Banco pronto com ${checagem.total} atendimentos.`);

  // =========================
  // READ (SELECT)
  // =========================

  const todos = await db.all(`
    SELECT * FROM atendimentos
  `);

  console.table(todos);

  // SELECT específico
  const atendimentosMaria = await db.all(`
    SELECT * FROM atendimentos WHERE paciente = 'Dona Maria'
  `);

  console.table(atendimentosMaria);

  // =========================
  // UPDATE
  // =========================

  await db.run(`
    UPDATE atendimentos
    SET status_atendimento = 'Em acompanhamento'
    WHERE nivel_dependencia = 'Alta'
  `);

  console.log("Atendimentos de alta dependência atualizados");

  // =========================
  // DELETE
  // =========================

  await db.run(`
    DELETE FROM atendimentos WHERE id = 2
  `);

  console.log("Atendimento ID 2 removido");

  // Relatório final
  const resultadoFinal = await db.all(`
    SELECT * FROM atendimentos
  `);

  console.table(resultadoFinal);

  console.log("Banco de dados ZelaIdoso configurado com sucesso!");

  return db;
};

module.exports = { criarBanco };

criarBanco();