import express from 'express';
import { register, login, getUserCount } from '../controllers/user.controller.js';


const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/count", getUserCount);

export default router;