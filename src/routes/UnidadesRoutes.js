import express from 'express';
import UnidadeController from '../controller/UnidadeController.js';

const router = express.Router();

// Inserir unidade
router.post('/', UnidadeController.inserirUnidade);

// Listar todas unidades
router.get('/', UnidadeController.listarUnidades);

// Listar unidade por ID
router.get('/:id', UnidadeController.getUnidadeById);

// Deletar unidade por ID
router.delete('/:id', UnidadeController.deletarUnidade);

export default router;
