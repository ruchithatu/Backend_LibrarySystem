import express from 'express';
import { signupUserController,loginUserController } from '../Controller/userController.js';
import { protect } from '../Middleware/protect.js';

const router=express.Router();

router.post('/signup', signupUserController);
router.post('/login', loginUserController);
router.get('/protected', protect, (req, res) => {
    res.status(200).json({ message: 'You have accessed a protected route', user: req.user });
});

export default router;