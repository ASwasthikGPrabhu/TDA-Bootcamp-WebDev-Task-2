import { Router } from "express";

import {
    placeOrder,
    getOrders,
    getOrderById
} from "../controllers/order.controller";

const router = Router();

router.post("/", placeOrder);

router.get("/", getOrders);

router.get("/:id", getOrderById);

export default router;