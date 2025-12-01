-- =====================================================================
--  TRIGGER: Definir automaticamente data_registro no pagamento
--  Regra RNF06: data_registro deve ser preenchida com NOW() no momento
--  da inserção.
-- =====================================================================

DELIMITER $$

CREATE TRIGGER set_data_registro
BEFORE INSERT ON pagamento
FOR EACH ROW
BEGIN
    SET NEW.data_registro = NOW();
END$$

DELIMITER ;
