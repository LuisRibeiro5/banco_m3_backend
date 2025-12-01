import express from 'express';
import PagadoresRouter from './PagadoresRoutes.js';
import UnidadesRouter from './UnidadesRoutes.js';
import PagamentosRouter from './PagamentosRoutes.js';

const router = express.Router();

router.use('/pagadores', PagadoresRouter);
router.use('/unidades', UnidadesRouter);
router.use('/pagamentos', PagamentosRouter);    

export default router;