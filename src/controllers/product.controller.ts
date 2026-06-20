import { Request, Response } from "express";

import {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
} from "../services/product.service";

export const getProducts = (
    req: Request,
    res: Response
): void => {

    const category = req.query.category as string | undefined;

    const minPrice = req.query.minPrice
        ? Number(req.query.minPrice)
        : undefined;

    const maxPrice = req.query.maxPrice
        ? Number(req.query.maxPrice)
        : undefined;

    const page = req.query.page
        ? Number(req.query.page)
        : undefined;

    const limit = req.query.limit
        ? Number(req.query.limit)
        : undefined;

    const result = getAllProducts(
        category,
        minPrice,
        maxPrice,
        page,
        limit
    );
    
    res.status(200).json(result);
};

export const getProduct = (
    req: Request,
    res: Response
): void => {

    const id = Number(req.params.id);

    console.log("Requested ID:", id);

    const product = getProductById(id);

    console.log("Found Product:", product);

    if (!product) {
        res.status(404).json({
            message: "Product not found"
        });
        return;
    }

    res.status(200).json(product);
};

export const createProduct = (
    req: Request,
    res: Response
): void => {

    const { name, category, price, stock } = req.body;

    if (
        !name ||
        !category ||
        typeof price !== "number" ||
        typeof stock !== "number"
    ) {
        res.status(400).json({
            message: "Invalid request body"
        });
        return;
    }

    const product = addProduct(
        name,
        category,
        price,
        stock
    );

    res.status(201).json(product);
};

export const updateProductController = (
    req: Request,
    res: Response
): void => {

    const id = Number(req.params.id);

    const { name, category, price, stock } = req.body;

    const updatedProduct = updateProduct(
        id,
        name,
        category,
        price,
        stock
    );

    if (!updatedProduct) {
        res.status(404).json({
            message: "Product not found"
        });
        return;
    }

    res.status(200).json(updatedProduct);
};

export const deleteProductController = (
    req: Request,
    res: Response
): void => {

    const id = Number(req.params.id);

    const deleted = deleteProduct(id);

    if (!deleted) {
        res.status(404).json({
            message: "Product not found"
        });
        return;
    }

    res.status(204).send();
};