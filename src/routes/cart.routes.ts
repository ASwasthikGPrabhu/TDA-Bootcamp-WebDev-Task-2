import { Router } from "express";

import {
    addToCart,
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart
} from "../controllers/cart.controller";

const router = Router();

router.get("/", getCart);

router.post("/items", addToCart);

router.patch(
    "/items/:productId",
    updateCartItem
);

router.delete(
    "/items/:productId",
    removeCartItem
);

router.delete("/", clearCart);

export default router;