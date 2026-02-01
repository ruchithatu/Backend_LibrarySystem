import express from 'express';
import { createBookController,getBookByIdController,updateBookController,deleteBookController} from '../Controller/bookController.js';

const router=express.Router();

router.post('/add', createBookController);
router.get('/view/:id', getBookByIdController);
router.put('/update/:id', updateBookController);
router.delete('/delete/:id', deleteBookController);

export default router;