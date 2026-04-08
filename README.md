

# 🚀API Zela Idoso
##  📌 Sobre o Projeto
A API **Zela Idoso** é uma aplicação voltada para o cuidado e acompanhamento de idosos,como:

- Alongamento
- Medir Glicose
- Higiene
- Medicação
- Alimentação

Essa API nos permite  criar, visualizar, atualizar  e deletar atendimentos.

## 🛠️ Tecnologias utilizadas

- Node.js
- Express
- SQLite
- SQLite3
- Postman
- Nodemon


## 📦 Instalação
`npm install`

---


## ▶️ Como Executar
```bash
npm run dev
```
http://localhost:3000

[Clique Aqui](http://localhost:3000)



##  🗄️ Banco de Dados
O banco de dados é criado automaticamente ao iniciar o projeto.

```
database.db
```

## 🗄️ Banco de Dados


| Campo              | Descrição                          |
|--------------------|------------------------------------|
| id                 | Identificador único                |
| tipo_atendimento   | Tipo de atendimento (ex: Higiene)  |
| paciente           | Nome do paciente                   |
| descricao          | Detalhes do atendimento            |
| nivel_dependencia  | Baixa, Média ou Alta               |
| nome_cuidadora     | Nome da cuidadora responsável      |
| data_registro      | Data em que foi registrado         |
| hora_registro      | Hora em que foi registrado         |
| status_atendimento | Situação do atendimento            |
---


## 🔗 Endpoints
### 🏠 Rota Inicial

```http
GET /

```


Retorna uma página HTML simples com informações da API.


---

### Rota para listar todos os atendimentos

```http
GET /atendimentos
```
Retorna todos os registros do banco de dados
---

### Rota para buscar um  atendimento espefífico (ID)

```http
GET /atendimentos/:id
```

Ex: /atendimentos/:1

Retorna um  atendimento espefífico
---
### Rota para criar um novo atendimento

```http
POST /atendimentos
```
### Body (JSON)
```http
{
   
 "tipo_atendimento": "Curativo",
    "paciente": "Vera Cordeiro",
    "descricao": "Troca diária de curativo",
    "nivel_dependencia": "Alta",
    "nome_cuidadora": "Ana Cuidadora",
    "data_registro": "04/04/2026",
    "hora_registro": "22:00",
    "status_atendimento": "Realizado"

  }
  ```
## Rota para atualizar um atendimento

```http
PUT/atendimentos/:id
```
### Body (JSON)

```http
  
 {
     "descricao": "Aumento na dosagem da medicação",
    "nivel_dependencia": "Média",
     "status_atendimento": "Realizado"
}
 
  ```
### Rota para deletar um atendimento

```http
DELETE/atendimentos/:id
```

## 🔒 Segurança
A API utiliza '?' nas queries SQL:

 
 ```sql
WHERE id = ?
```

Isso evita o SQL Injection

---

## 📚 Conceitos
- CRUD (Create,Read,Uldate, Delete)
- Rotas com Express
- Métodos/Verbos HTTP

---

## 👩‍💻Projeto Educacional
Este projeto foi desenvolvido para fins de aprendizado em back-end com Node.js
Criado por Mônica dos Santos


<!---## Esses emojis são um padrão em praticamente TODO README:

## 🚀Nome da API / Projeto
## 📌Sobre o projeto
## 🎯 Objetivo
## 🛠️ tecnologia
## 📦 Instalação
## 🧰 Como Executar
## 🔧 Configurações
## 🗄️ Banco de Dados
## 🧾 Pontos finais
## 🔒 Segurança
## 📚 Conceitos
## 💡 Dicas / Melhorias
## 👨‍💻 Autor

---

## 🧾 Descrição
## 🧰 Ferramentas
## 🌎 Ambiente
## 🗃️ Dados
## 📄tabela
## 📩 Requisições
## 📥 Entrada de dados
## 📤 Saída de dados
## 🚫 Bloqueios / proteção
## 🧠 Aprendizado
## 🔔 Educacional
## ⚠️ Atenção
## ❗ Importante
## 🤝 Contribuição
## 🪪 Licença -->
