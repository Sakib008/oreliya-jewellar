'use client';

import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/product/ProductCard';
import styles from './page.module.css';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getWishlistItems } from '@/lib/api/wishlist';

export default function WishlistPage() {
    const { user, loading: authLoading } = useAuth();
    const { wishlistIds } = useWishlist();
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }

        const fetchProducts = async () => {
            try {
                const items = await getWishlistItems(user.id);
                setProducts(items.map((item: any) => item.products));
            } catch (error) {
                console.error('Error fetching wishlist products', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [user, wishlistIds]); // Re-fetch when IDs change (e.g. removed)

    if (authLoading || loading) return <div className={styles.empty}>Loading...</div>;

    if (!user) {
        return (
            <div className={styles.empty}>
                <h2>Please Login</h2>
                <p>You need to be logged in to view your wishlist.</p>
                <Link href="/login" className={styles.btn}>Sign In</Link>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className={styles.empty}>
                <h2>Your Wishlist is Empty</h2>
                <p>Save items you love to your wishlist.</p>
                <Link href="/shop" className={styles.btn}>Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.title}>My Wishlist</h1>
                <div className={styles.grid}>
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            {...product}
                            originalPrice={product.original_price}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
