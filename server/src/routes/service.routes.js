import express from 'express';
import { createGymClass, getAllGymClasses, deleteGymClass, updateGymClass, getGymClassCount } from '../controllers/service.controller.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.post('/', upload.single('image'), createGymClass);

router.get('/', getAllGymClasses);

router.get('/count', getGymClassCount);

router.delete('/:id', deleteGymClass);

router.put('/:id', updateGymClass);

export default router;
