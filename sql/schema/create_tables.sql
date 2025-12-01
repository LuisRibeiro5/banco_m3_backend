-- Tabela: pagador
CREATE TABLE IF NOT EXISTS pagador (
    id_pagador INT PRIMARY KEY AUTO_INCREMENT,
    nome_completo VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    documento VARCHAR(50) NOT NULL,
    telefone VARCHAR(50)
);

-- Tabela: unidade
CREATE TABLE IF NOT EXISTS unidade (
    id_unidade INT PRIMARY KEY AUTO_INCREMENT,
    numero VARCHAR(50) NOT NULL,
    bloco VARCHAR(50) NOT NULL
);

-- Tabela: pagamento
CREATE TABLE IF NOT EXISTS pagamento (
    id_pagamento INT PRIMARY KEY AUTO_INCREMENT,
    id_pagador INT NOT NULL,
    data_pagamento DATE NOT NULL,
    comprovante LONGBLOB,
    ano_referencia INT NOT NULL,
    mes_referencia INT NOT NULL,
    id_unidade INT NOT NULL,
    data_registro DATETIME,

    CONSTRAINT fk_pagamento_pagador
        FOREIGN KEY (id_pagador)
        REFERENCES pagador(id_pagador),

    CONSTRAINT fk_pagamento_unidade
        FOREIGN KEY (id_unidade)
        REFERENCES unidade(id_unidade)
);
