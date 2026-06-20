export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
}

export interface CartItem {
    productId: number;
    quantity: number;
}

export interface CartResponseItem {
    productId: number;
    quantity: number;
    price: number;
    subtotal: number;
}

export interface OrderItem {
    productId: number;
    quantity: number;
    price: number;
}

export interface Order {
    id: number;
    items: OrderItem[];
    total: number;
    createdAt: string;
}