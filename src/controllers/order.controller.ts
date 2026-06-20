import { Request, Response } from "express";
import { cart, products, orders } from "../data/store";
import { Order } from "../types";
import { AppError } from "../utils/AppError";

export const placeOrder = (
    req: Request,
    res: Response
): void => {

    if (cart.length === 0) {
        throw new AppError(400, "Cart is empty");
    }

    for (const item of cart) {

        const product = products.find(
            p => p.id === item.productId
        );

        if (!product) {
            throw new AppError(
                404,
                "Product not found"
            );
        }

        if (item.quantity > product.stock) {
            throw new AppError(
                409,
                "Insufficient stock"
            );
        }
    }

    const orderItems = cart.map(item => {

        const product = products.find(
            p => p.id === item.productId
        )!;

        product.stock -= item.quantity;

        return {
            productId: item.productId,
            quantity: item.quantity,
            price: product.price
        };
    });

    const total = orderItems.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    const order: Order = {
        id: orders.length + 1,
        items: orderItems,
        total,
        createdAt: new Date().toISOString()
    };

    orders.push(order);

    cart.length = 0;

    res.status(201).json(order);
};

export const getOrders = (
    req: Request,
    res: Response
): void => {

    res.json(orders);
};

export const getOrderById = (
    req: Request,
    res: Response
): void => {

    const id = Number(req.params.id);

    const order = orders.find(
        o => o.id === id
    );

    if (!order) {
        throw new AppError(
            404,
            "Order not found"
        );
    }

    res.json(order);
};