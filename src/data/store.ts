import { Product, CartItem, Order } from "../types";

export const products: Product[] = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 50000,
        stock: 10
    },
    {
        id: 2,
        name: "Phone",
        category: "Electronics",
        price: 30000,
        stock: 20
    }
];

export const cart: CartItem[] = [];

export const orders: Order[] = [];