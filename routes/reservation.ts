import { Router } from 'express';
import ReservationController from '../controllers/reservation.js'; 
import { authMiddleware } from '../middlewares/auth.js';
import ConsumptionController from '../controllers/consumption.js';

const reservationRoutes = Router();
const reservationController = new ReservationController();
const consumptionController = new ConsumptionController();

reservationRoutes.use(authMiddleware);

// --- Rotas do CRUD de Reservas ---
reservationRoutes.post('/', authMiddleware, reservationController.create);
reservationRoutes.get('/', authMiddleware, reservationController.getAll);
reservationRoutes.put('/:id', authMiddleware, reservationController.update);
reservationRoutes.patch('/:id/cancel', authMiddleware, reservationController.cancel);
reservationRoutes.patch('/:id/check-in', authMiddleware, reservationController.checkIn);
reservationRoutes.patch('/:id/check-out', authMiddleware, reservationController.checkOut);
reservationRoutes.patch('/:id/consumption', authMiddleware, consumptionController.addConsumption);

export default reservationRoutes;