'use client';

import { ShoppingBag, Trash2 } from 'lucide-react';
import styles from './page.module.css';

const cartItems = [
    { id: '1', name: 'Diamond Solitaire Ring', price: 89999, quantity: 1, image: 'linear-gradient(to bottom right, #e0e0e0, #ffffff)' },
    { id: '2', name: 'Gold Layered Necklace', price: 45000, quantity: 1, image: 'linear-gradient(to bottom right, #f3e5f5, #ffffff)' },
];

export default function CartPage() {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.03;
    const total = subtotal + tax;

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.title}>
                    <ShoppingBag size={36} />
                    Shopping Cart
                </h1>

                <div className={styles.content}>
                    <div className={styles.itemsSection}>
                        {cartItems.map((item) => (
                            <div key={item.id} className={styles.cartItem}>
                                <div className={styles.itemImage} style={{ background: item.image }}></div>
                                <div className={styles.itemDetails}>
                                    <h3>{item.name}</h3>
                                    <p className={styles.itemPrice}>₹{item.price.toLocaleString()}</p>
                                </div>
                                <div className={styles.quantityControl}>
                                    <button>-</button>
                                    <span>{item.quantity}</span>
                                    <button>+</button>
                                </div>
                                <div className={styles.itemTotal}>₹{(item.price * item.quantity).toLocaleString()}</div>
                                <button className={styles.removeBtn}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className={styles.summary}>
                        <h2>Order Summary</h2>
                        <div className={styles.summaryRow}>
                            <span>Subtotal</span>
                            <span>₹{subtotal.toLocaleString()}</span>
                        </div>
                        <div className={styles.summaryRow}>
                            <span>Tax (3%)</span>
                            <span>₹{tax.toLocaleString()}</span>
                        </div>
                        <div className={styles.summaryRow}>
                            <span>Shipping</span>
                            <span className={styles.free}>Free</span>
                        </div>
                        <div className={`${styles.summaryRow} ${styles.total}`}>
                            <span>Total</span>
                            <span>₹{total.toLocaleString()}</span>
                        </div>
                        <button className={styles.checkoutBtn}>Proceed to Checkout</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
