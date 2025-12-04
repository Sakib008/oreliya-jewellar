'use client';

import ProductCard from '@/components/product/ProductCard';
import { Heart } from 'lucide-react';
import styles from './page.module.css';

const wishlistItems = [
    { id: '1', name: 'Diamond Solitaire Ring', price: 89999, originalPrice: 99999, image: 'linear-gradient(to bottom right, #e0e0e0, #ffffff)' },
    { id: '2', name: 'Gold Layered Necklace', price: 45000, image: 'linear-gradient(to bottom right, #f3e5f5, #ffffff)' },
    { id: '5', name: 'Emerald Pendant', price: 55000, image: 'linear-gradient(to bottom right, #e8f5e9, #ffffff)' },
];

export default function WishlistPage() {
    const isEmpty = wishlistItems.length === 0;

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>
                        <Heart size={36} fill="var(--color-primary)" color="var(--color-primary)" />
                        My Wishlist
                    </h1>
                    <p className={styles.subtitle}>{wishlistItems.length} items saved</p>
                </div>

                {isEmpty ? (
                    <div className={styles.emptyState}>
                        <Heart size={80} color="#ccc" />
                        <h2>Your wishlist is empty</h2>
                        <p>Save your favorite items to view them later</p>
                        <a href="/shop" className={styles.shopBtn}>Start Shopping</a>
                    </div>
                ) : (
                    <div className={styles.grid}>
                        {wishlistItems.map((item) => (
                            <ProductCard key={item.id} {...item} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
