import { Router } from "express";
import {createProduct, updateProduct, deleteProduct, getAllProduct} from "../controllers/product.controller.js";

const productRouters  = Router();

productRouters.post('/create-product', createProduct);
productRouters.patch('/update-product/:productname', updateProduct)
productRouters.delete('/delete-product/:productname', deleteProduct)
productRouters.get('/get-products', getAllProduct)

export default productRouters;