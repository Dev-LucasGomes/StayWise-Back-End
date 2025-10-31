import { Router } from 'express';
import EmployeeController from '../controllers/manager.js';
import { authMiddleware } from '../middlewares/auth.js';
// import { authMiddleware, managerMiddleware } from '../middlewares/auth.js'; // IMPORTANTE!

const managerRouter = Router();
const employeeController = new EmployeeController();

// IMPORTANTE: Todas estas rotas devem ser protegidas para serem acessadas apenas por um Gerente.
// Você faria isso com um middleware de autenticação e autorização, como no exemplo comentado:
// router.use(authMiddleware, managerMiddleware);


// Rota para criar um novo funcionário (POST /api/employees)
managerRouter.post('/', authMiddleware, employeeController.create);

// Rota para listar todos os funcionários (GET /api/employees)
managerRouter.get('/', authMiddleware, employeeController.getAll);
managerRouter.get('/:id', authMiddleware, employeeController.getEmployeeById);
// Rota para atualizar um funcionário (PUT /api/employees/:id)
managerRouter.put('/:id', authMiddleware, employeeController.update);

// Rota para desativar um funcionário (PATCH /api/employees/:id/deactivate)
managerRouter.patch('/:id/deactivate', authMiddleware, employeeController.deactivate);

export default managerRouter;