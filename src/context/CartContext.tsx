'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { getCartItems, addToCart, removeFromCart, updateCartQuantity } from '@/lib/api/cart';
import { loadStripe } from '@stripe/stripe-js';

type CartItem = {
    id: string; // cart_item id
    product_id: string;
    quantity: number;
    products: any; // joined product data
};

type CartContextType = {
    items: CartItem[];
    cartCount: number;
    cartTotal: number;
    addItem: (productId: string, quantity?: number) => Promise<void>;
    removeItem: (productId: string) => Promise<void>;
    updateQuantity: (productId: string, quantity: number) => Promise<void>;
    checkout: () => Promise<void>;
    loading: boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [items, setItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) {
            setItems([]);
            return;
        }

        const fetchCart = async () => {
            try {
                const cartData = await getCartItems(user.id);
                setItems(cartData);
            } catch (error) {
                console.error('Failed to fetch cart', error);
            }
        };

        fetchCart();
    }, [user]);

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = items.reduce((acc, item) => acc + (item.quantity * (item.products?.price || 0)), 0);

    const addItem = async (productId: string, quantity = 1) => {
        if (!user) {
            alert('Please login to add to cart');
            return;
        }

        try {
            await addToCart(user.id, productId, quantity);
            const cartData = await getCartItems(user.id);
            setItems(cartData);
            alert('Added to cart!');
        } catch (error) {
            console.error('Failed to add to cart', error);
        }
    };

    const removeItem = async (productId: string) => {
        if (!user) return;
        try {
            await removeFromCart(user.id, productId);
            setItems(prev => prev.filter(item => item.product_id !== productId));
        } catch (error) {
            console.error('Failed to remove from cart', error);
        }
    };

    const updateQuantity = async (productId: string, quantity: number) => {
        if (!user) return;
        try {
            await updateCartQuantity(user.id, productId, quantity);
            const cartData = await getCartItems(user.id);
            setItems(cartData);
        } catch (error) {
            console.error('Failed to update quantity', error);
        }
    };

    const checkout = async () => {
        if (!user) return;
        setLoading(true);

        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: items.map(item => ({
                        product_id: item.product_id,
                        quantity: item.quantity
                    })),
                    userId: user.id,
                    email: user.email
                })
            });

            const { sessionId, error } = await res.json();

            if (error) {
                alert(error);
                setLoading(false);
                return;
            }

            const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
            if (stripe) {
                await stripe.redirectToCheckout({ sessionId });
            }
        } catch (err) {
            console.error('Checkout failed', err);
            alert('Checkout failed. Please try again.');
            setLoading(false);
        }
    };

    return (
        <CartContext.Provider value={{ items, cartCount, cartTotal, addItem, removeItem, updateQuantity, checkout, loading }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
