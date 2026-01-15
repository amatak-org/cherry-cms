import express from 'express';
import { ContentTypeController } from '../controllers/ContentTypeController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const controller = new ContentTypeController();

router.use(authenticate);

router.get('/', controller.getAll.bind(controller));
router.get('/:id', controller.getById.bind(controller));
router.post('/', controller.create.bind(controller));
router.put('/:id', controller.update.bind(controller));
router.delete('/:id', controller.delete.bind(controller));

export default router;