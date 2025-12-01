/* RNF05. A inserção e deleção de registros em tabela deve ser realizada 
por meio de chamada de store procedures. */

-- INSERCOES

DELIMITER $$

--  insere pagador
CREATE PROCEDURE inserir_pagador (
    IN p_nome VARCHAR(255),
    IN p_email VARCHAR(255),
    IN p_documento VARCHAR(50),
    IN p_telefone VARCHAR(50)
)
BEGIN
    INSERT INTO pagador (nome_completo, email, documento, telefone)
    VALUES (p_nome, p_email, p_documento, p_telefone);
END$$

--  insere unidade
CREATE PROCEDURE inserir_unidade (
    IN p_numero VARCHAR(50),
    IN p_localizacao VARCHAR(50)
)
BEGIN
    INSERT INTO unidade (numero_identificador,localizacao)
    VALUES (p_numero, p_localizacao);
END$$

--  insere pagamento
CREATE PROCEDURE inserir_pagamento (
    IN p_id_pagador INT,
    IN p_comprovante LONGBLOB,
    IN p_ano_referencia INT,
    IN p_mes_referencia INT,
    IN p_id_unidade INT
)
BEGIN
    INSERT INTO pagamento (id_pagador, comprovante, ano_referencia, mes_referencia, id_unidade)
    VALUES (p_id_pagador, p_comprovante, p_ano_referencia, p_mes_referencia, p_id_unidade);
END$$

--  DELECOES

--  deleta pagador
CREATE PROCEDURE deletar_pagador (
    IN p_id_pagador INT
)
BEGIN
    DELETE FROM pagamento WHERE id_pagador = p_id_pagador;
    DELETE FROM pagador WHERE id_pagador = p_id_pagador;
END$$

--  deleta unidade
CREATE PROCEDURE deletar_unidade (
    IN p_id_unidade INT
)  
BEGIN
    DELETE FROM pagamento WHERE id_unidade = p_id_unidade;
    DELETE FROM unidade WHERE id_unidade = p_id_unidade;
END$$

--  deleta pagamento
CREATE PROCEDURE deletar_pagamento (
    IN p_id_pagamento INT
)
BEGIN
    DELETE FROM pagamento WHERE id_pagamento = p_id_pagamento;
END$$

-- LISTAGENS
CREATE PROCEDURE listar_pagamentos()
BEGIN
    SELECT 
        p.id_pagamento,
        pag.nome_completo AS pagador,
        p.data_pagamento,
        p.ano_referencia,
        p.mes_referencia,
        u.numero_identificador AS unidade
    FROM pagamento p
    JOIN pagador pag ON pag.id_pagador = p.id_pagador
    JOIN unidade u ON u.id_unidade = p.id_unidade
    ORDER BY p.ano_referencia ASC, p.mes_referencia ASC;
END$$

DELIMITER ;