import { Router } from 'express';
import HousekeepingController from '../controllers/housekeeping.js';
// import { authMiddleware, governanceMiddleware } from '../middlewares/auth.js'; // Proteger rotas

const housekeepingRouter = Router();
const housekeepingController = new HousekeepingController();

// Todas estas rotas devem ser protegidas para serem acessadas apenas pela Governança.
// router.use(authMiddleware, governanceMiddleware);

// Rota para listar os quartos para a governança (GET /api/housekeeping/rooms)
housekeepingRouter.get('/rooms', housekeepingController.getHousekeepingList);

// Rota para atualizar o status do quarto para disponível (PATCH /api/housekeeping/rooms/:id/available)
housekeepingRouter.patch('/rooms/:id/available', housekeepingController.updateRoomToAvailable);

export default housekeepingRouter;