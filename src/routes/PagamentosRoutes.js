import express from 'express';
import PagamentosController from '../controller/PagamentosController.js'; 

const router = express.Router();

// Inserir pagamento
router.post('/', PagamentosController.inserirPagamento);

// Listar todos pagamentos
router.get('/', PagamentosController.listarPagamentos);

// Listar pagamento por ID
router.get('/:id', PagamentosController.getPagamentoById);

// Deletar pagamento por ID
router.delete('/:id', PagamentosController.deletarPagamento);

// Obter comprovante de pagamento por ID
router.get('/:id/comprovante', PagamentosController.obterComprovante);

export default router;
