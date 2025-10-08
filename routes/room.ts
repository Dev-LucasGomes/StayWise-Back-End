import { Router } from 'express';
import RoomController from '../controllers/room.js';
// import { authMiddleware, managerMiddleware } from '../middlewares/auth.js'; // Proteger rotas

const roomRouter = Router();
const roomController = new RoomController();

// Todas estas rotas devem ser protegidas para serem acessadas apenas por um Gerente.
// router.use(authMiddleware, managerMiddleware);

// Rotas para Tipos de Quarto
roomRouter.post('/types', roomController.createRoomType);
roomRouter.get('/types', roomController.getAllRoomTypes);

// Rotas para Quartos
roomRouter.post('/', roomController.createRoom);
roomRouter.get('/', roomController.getAllRooms);
roomRouter.put('/:id', roomController.updateRoom);

export default roomRouter;