import { Router } from 'express';
import * as tshirtController from '../controllers/tshirt.controller.js'
import * as tshirtMiddleware from '../middlewares/tshirt.middleware.js';

const router = Router();

router.get("/", tshirtMiddleware.validateRequest, tshirtController.getAll);
router.get("/:id", tshirtController.getById);

export default router;