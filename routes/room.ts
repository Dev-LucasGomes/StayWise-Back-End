import { Router } from 'express';
import RoomController from '../controllers/room.js';
import { authMiddleware } from '../middlewares/auth.js';
// import { authMiddleware, managerMiddleware } from '../middlewares/auth.js'; // Proteger rotas

const roomRouter = Router();
const roomController = new RoomController();

// Todas estas rotas devem ser protegidas para serem acessadas apenas por um Gerente.
// router.use(authMiddleware, managerMiddleware);

// Rotas para Tipos de Quarto
roomRouter.post('/types', roomController.createRoomType);
roomRouter.get('/types', roomController.getAllRoomTypes);

// Rotas para Quartos
roomRouter.post('/', authMiddleware, roomController.createRoom);
roomRouter.get('/', authMiddleware, roomController.getAllRooms);
roomRouter.put('/:id', authMiddleware, roomController.updateRoom);

export default roomRouter;