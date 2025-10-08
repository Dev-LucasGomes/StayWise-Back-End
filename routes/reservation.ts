import { Router } from 'express';
import ReservationController from '../controllers/reservation.js'; 
import { authMiddleware } from '../middlewares/auth.js';
import ConsumptionController from '../controllers/consumption.js';

const reservationRoutes = Router();
const reservationController = new ReservationController();
const consumptionController = new ConsumptionController();

reservationRoutes.use(authMiddleware);

// --- Rotas do CRUD de Reservas ---
reservationRoutes.post('/', reservationController.create);
reservationRoutes.get('/', reservationController.getAll);
reservationRoutes.put('/:id', reservationController.update);
reservationRoutes.patch('/:id/cancel', reservationController.cancel);
reservationRoutes.patch('/:id/check-in', reservationController.checkIn);
reservationRoutes.patch('/:id/check-out', reservationController.checkOut);
reservationRoutes.patch('/:id/consumption', consumptionController.addConsumption);

export default reservationRoutes;