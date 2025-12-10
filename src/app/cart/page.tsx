'use client';

import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';
import Link from 'next/link';
import { Trash2, Plus, Minus, Loader } from 'lucide-react';

export default function CartPage() {
    const { user, loading: authLoading } = useAuth();
    const { items, cartTotal, updateQuantity, removeItem, checkout, loading: cartLoading } = useCart();

    if (authLoading) return <div className={styles.empty}>Loading...</div>;

    if (!user) {
        return (
            <div className={styles.empty}>
                <h2>Please Login</h2>
                <p>You need to be logged in to view your cart.</p>
                <Link href="/login" className={styles.btn}>Sign In</Link>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className={styles.empty}>
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added anything yet.</p>
                <Link href="/shop" className={styles.btn}>Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.title}>Shopping Cart</h1>

                <div className={styles.layout}>
                    <div className={styles.cartItems}>
                        {items.map((item) => (
                            <div key={item.id} className={styles.item}>
                                <div className={styles.imagePlaceholder} style={{ background: item.products.image }}></div>

                                <div className={styles.info}>
                                    <Link href={`/product/${item.product_id}`} className={styles.itemName}>
                                        {item.products.name}
                                    </Link>
                                    <p className={styles.itemPrice}>₹{item.products.price.toLocaleString()}</p>
                                    <p className={styles.metal}>{item.products.metal_type}</p>
                                </div>

                                <div className={styles.controls}>
                                    <div className={styles.quantity}>
                                        <button onClick={() => updateQuantity(item.product_id, item.quantity - 1)} disabled={item.quantity <= 1}>
                                            <Minus size={14} />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.product_id, item.quantity + 1)}>
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <button className={styles.removeBtn} onClick={() => removeItem(item.product_id)}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                                <div className={styles.itemTotal}>
                                    ₹{(item.products.price * item.quantity).toLocaleString()}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.summary}>
                        <h3>Order Summary</h3>
                        <div className={styles.summaryRow}>
                            <span>Subtotal</span>
                            <span>₹{cartTotal.toLocaleString()}</span>
                        </div>
                        <div className={styles.summaryRow}>
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className={`${styles.summaryRow} ${styles.total}`}>
                            <span>Total</span>
                            <span>₹{cartTotal.toLocaleString()}</span>
                        </div>
                        <button
                            className={styles.checkoutBtn}
                            onClick={checkout}
                            disabled={cartLoading}
                        >
                            {cartLoading ? <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><Loader className="spin" size={20} /> Processing...</span> : 'Proceed to Checkout'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
