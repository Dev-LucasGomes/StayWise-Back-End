// Em /routes/guestRoutes.ts

import { Router } from 'express';
import GuestController from '../controllers/guest.js';

const guestRoutes = Router();
const guestController = new GuestController();

guestRoutes.post('/', guestController.create);
guestRoutes.get('/', guestController.getAll);

export default guestRoutes;