import { Request, Response } from "express";
import { cart, products } from "../data/store";
import { AppError } from "../utils/AppError";

export const addToCart = (req: Request, res: Response): void => {
    const { productId, quantity } = req.body;

    const product = products.find(p => p.id === productId);

    if (!product) {
        throw new AppError(404, "Product not found");
    }

    if (quantity <= 0) {
        throw new AppError(400, "Invalid quantity");
    }

    if (quantity > product.stock) {
        throw new AppError(409, "Insufficient stock");
    }

    const existingItem = cart.find(
        item => item.productId === productId
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ productId, quantity });
    }

    res.status(200).json({
        message: "Item added to cart",
        cart
    });
};

export const getCart = (req: Request, res: Response): void => {

    const items = cart.map(item => {

        const product = products.find(
            p => p.id === item.productId
        );

        return {
            productId: item.productId,
            quantity: item.quantity,
            price: product!.price,
            subtotal: product!.price * item.quantity
        };
    });

    const total = items.reduce(
        (sum, item) => sum + item.subtotal,
        0
    );

    res.json({
        items,
        total
    });
};

export const updateCartItem = (
    req: Request,
    res: Response
): void => {

    const productId = Number(req.params.productId);
    const { quantity } = req.body;

    const item = cart.find(
        c => c.productId === productId
    );

    if (!item) {
        throw new AppError(404, "Cart item not found");
    }

    if (quantity <= 0) {
        throw new AppError(400, "Invalid quantity");
    }

    item.quantity = quantity;

    res.json(item);
};

export const removeCartItem = (
    req: Request,
    res: Response
): void => {

    const productId = Number(req.params.productId);

    const index = cart.findIndex(
        c => c.productId === productId
    );

    if (index === -1) {
        throw new AppError(404, "Cart item not found");
    }

    cart.splice(index, 1);

    res.json({
        message: "Item removed"
    });
};

export const clearCart = (
    req: Request,
    res: Response
): void => {

    cart.length = 0;

    res.json({
        message: "Cart cleared"
    });
};