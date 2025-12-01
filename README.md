Sistema de Pagamentos de Condomínio — Backend

Este é o backend do sistema de registros de pagamentos de condomínio, desenvolvido para o trabalho da disciplina de Banco de Dados / Programação.
Ele fornece rotas REST para gerenciar:

Pagadores

Unidades

Pagamentos

Download de comprovantes

Geração automática de PDF do comprovante

Persistência em MySQL utilizando stored procedures e trigger

🚀 Tecnologias Utilizadas
Tecnologia	Uso
Node.js + Express	Servidor backend
MySQL	Banco de dados
Stored Procedures	Inserção e deleção
Trigger	Preencher data_registro automaticamente
Multer (Memory Storage)	Para arquivos (caso fosse necessário)
PDFKit	Gerar o PDF do comprovante
dotenv	Variáveis de ambiente
Docker (opcional)	Rodar MySQL
🗂 Estrutura do Projeto
backend/
│
├── src/
│   ├── controller/
│   │   ├── PagadoresController.js
│   │   ├── UnidadesController.js
│   │   └── PagamentosController.js
│   │
│   ├── routes/
│   │   ├── pagadoresRoutes.js
│   │   ├── unidadesRoutes.js
│   │   └── pagamentosRoutes.js
│   │
│   ├── db.js         → conexão MySQL
│   └── server.js     → inicia o servidor
│
├── .env              → NÃO É COMITADO (crie seu próprio)
├── .env.example      → modelo com variáveis necessárias
├── .gitignore
└── package.json

⚙️ Pré-requisitos

Antes de rodar o projeto você precisa ter instalado:

Node.js 18+

MySQL 8+ (local ou Docker)

Git

Postman ou Insomnia (para testar rotas)

🛠️ 1. Clonar o Repositório
git clone https://github.com/SEU_USUARIO/NOME_DO_REPO.git
cd backend

🔧 2. Instalar Dependências
npm install

📄 3. Criar o arquivo .env

Crie um arquivo:

backend/.env


E coloque as credenciais do seu MySQL:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=banco_m3
DB_PORT=3306


Você pode usar o arquivo de exemplo:

cp .env.example .env

🗄 4. Configurar o Banco de Dados

O banco precisa estar criado antes de rodar o backend.

4.1 Importar o arquivo SQL (com tabelas, procedures, gatilho, inserções)

No terminal do MySQL:

SOURCE caminho/para/seu/arquivo.sql;


ou no Docker:

docker exec -it mysql-serv1 mysql -u root -proot

▶️ 5. Iniciar o Servidor
npm start


Se tudo deu certo, verá:

Server is running on http://localhost:3000
Connected to MySQL

🔌 6. Testando as Rotas

Abaixo estão todas as rotas com exemplos de uso.

📍 Rotas de Pagadores
➤ Listar todos

GET

http://localhost:3000/pagadores

➤ Listar por ID

GET

http://localhost:3000/pagadores/:id

➤ Inserir Pagador

POST

http://localhost:3000/pagadores


Body JSON:

{
  "nome_completo": "João da Silva",
  "email": "joao@gmail.com",
  "documento": "123456789",
  "telefone": "99999-0000"
}

➤ Deletar Pagador

DELETE

http://localhost:3000/pagadores/:id

🏢 Rotas de Unidades
➤ Listar todas

GET

http://localhost:3000/unidades

➤ Listar por ID

GET

http://localhost:3000/unidades/:id

➤ Inserir Unidade

POST

http://localhost:3000/unidades


Body JSON:

{
  "numero_identificador": 101,
  "localizacao": "Bloco 2, 1º andar"
}

➤ Deletar Unidade

DELETE

http://localhost:3000/unidades/:id

💰 Rotas de Pagamentos
➤ Listar todos (já com JOIN pagador + unidade)

GET

http://localhost:3000/pagamentos

➤ Listar por ID

GET

http://localhost:3000/pagamentos/:id

➤ Inserir Pagamento

POST

http://localhost:3000/pagamentos


Body JSON:

{
  "id_pagador": 1,
  "data_pagamento": "2025-10-30",
  "ano_referencia": 2025,
  "mes_referencia": 10,
  "id_unidade": 1
}


📌 O backend gera automaticamente um PDF do comprovante e salva no banco em BLOB.

➤ Baixar o comprovante em PDF

GET

http://localhost:3000/pagamentos/:id/comprovante


O navegador (ou Postman) fará o download do arquivo.

🧪 Testes

Você pode testar tudo usando:

Postman

Insomnia

Thunder Client (VSCode)

👨‍💻 Como o Backend funciona rapidamente

Você envia dados para registrar um pagamento.

O backend gera um PDF com essas informações.

O PDF é salvo como BLOB no MySQL.

Você pode baixar esse PDF em qualquer momento.

As operações de:

Inserir

Deletar

são obrigatoriamente feitas por stored procedures, conforme requisitos.

✔️ Pronto!