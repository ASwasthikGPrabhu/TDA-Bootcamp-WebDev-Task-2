import { Router } from "express";

import {
    getProducts,
    getProduct,
    createProduct,
    updateProductController,
    deleteProductController
} from "../controllers/product.controller";

const router = Router();

router.get("/", getProducts);

router.get("/:id", getProduct);

router.post("/", createProduct);

router.put("/:id", updateProductController);

router.delete("/:id", deleteProductController);

export default router;