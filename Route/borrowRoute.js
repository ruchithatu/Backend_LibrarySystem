import express from 'express';
import { createBorrowController,getBorrowByIdController,updateBorrowController,deleteBorrowController,getBorrowsByUserIdController } from '../Controller/borrowController.js';

const router = express.Router();

router.post('/addbook', createBorrowController);
router.get('/view/:id', getBorrowByIdController);
router.put('/update/:id', updateBorrowController);
router.delete('/delete/:id', deleteBorrowController);
router.get('/user/:user_id', getBorrowsByUserIdController);

export default router;