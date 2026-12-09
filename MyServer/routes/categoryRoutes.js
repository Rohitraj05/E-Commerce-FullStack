import express from 'express'
import { addCategory, getAllCategory } from '../Controller/categoryController.js';

const categoryRouter = express.Router();

categoryRouter.post("/add-category",addCategory);
categoryRouter.get("/get-all-category",getAllCategory);

export default categoryRouter;