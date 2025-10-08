import { Router } from 'express';
import ServiceController from '../controllers/service.js';

const serviceRouter = Router();
const serviceController = new ServiceController();

// Rotas para /api/services
serviceRouter.post('/', serviceController.create);
serviceRouter.get('/', serviceController.getAll);

export default serviceRouter;