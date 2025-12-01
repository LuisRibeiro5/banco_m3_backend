import express from "express";
import PagadoresController from '../controller/PagadoresController.js';

const router = express.Router();    

// Because this router is mounted under `/pagadores`, use relative paths here:
router.get('/', PagadoresController.getPagadores);
router.get('/:id', PagadoresController.getPagadorById);
router.post('/', PagadoresController.createPagador);
// router.put('/:id', PagadoresController.updatePagador);
router.delete('/:id', PagadoresController.deletePagador);

export default router;