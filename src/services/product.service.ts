import { Product } from "../types";
import { products } from "../data/store";

export const getAllProducts = (
    category?: string,
    minPrice?: number,
    maxPrice?: number,
    page?: number,
    limit?: number
): Product[] => {

    let filteredProducts = [...products];

    if (category) {
        filteredProducts = filteredProducts.filter(
            product =>
                product.category.toLowerCase() ===
                category.toLowerCase()
        );
    }

    if (minPrice !== undefined) {
        filteredProducts = filteredProducts.filter(
            product => product.price >= minPrice
        );
    }

    if (maxPrice !== undefined) {
        filteredProducts = filteredProducts.filter(
            product => product.price <= maxPrice
        );
    }

    if (page && limit) {
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        filteredProducts = filteredProducts.slice(
            startIndex,
            endIndex
        );
    }

    return filteredProducts;
};

export const getProductById = (id: number): Product | undefined => {
    return products.find(product => product.id === id);
};

export const addProduct = (
    name: string,
    category: string,
    price: number,
    stock: number
): Product => {

    const newProduct: Product = {
        id: products.length + 1,
        name,
        category,
        price,
        stock
    };

    products.push(newProduct);

    return newProduct;
};

export const updateProduct = (
    id: number,
    name: string,
    category: string,
    price: number,
    stock: number
): Product | undefined => {

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        return undefined;
    }

    product.name = name;
    product.category = category;
    product.price = price;
    product.stock = stock;

    return product;
};

export const deleteProduct = (
    id: number
): boolean => {

    const index = products.findIndex(
        product => product.id === id
    );

    if (index === -1) {
        return false;
    }

    products.splice(index, 1);

    return true;
};