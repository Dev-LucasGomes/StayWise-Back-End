// Em /routes/guestRoutes.ts

import { Router } from 'express';
import GuestController from '../controllers/guest.js';
import { authMiddleware } from '../middlewares/auth.js';

const guestRoutes = Router();
const guestController = new GuestController();

guestRoutes.post('/', authMiddleware, guestController.create);
guestRoutes.get('/', authMiddleware, guestController.getAll);

export default guestRoutes;