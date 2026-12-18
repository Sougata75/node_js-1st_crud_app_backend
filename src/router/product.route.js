import express, { Router } from 'express';
import productController from '../controller/product.controller.js';


const router = express.Router();

router.post('/create/product',productController.createProduct);
router.get('/product',productController.getProduct);
router.put('/product/update/:id', productController.updateById);
router.delete('/product/delete/:id',productController.deleteProduct);
router.get('/product/search/:query', productController.searchByName);

export default router;