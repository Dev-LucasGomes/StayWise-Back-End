import { Router } from 'express';
import ServiceController from '../controllers/service.js';
import { authMiddleware } from '../middlewares/auth.js';

const serviceRouter = Router();
const serviceController = new ServiceController();

// Rotas para /api/services
serviceRouter.post('/', authMiddleware, serviceController.create);
serviceRouter.get('/', authMiddleware, serviceController.getAll);

export default serviceRouter;