'use client';

import Link from 'next/link';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    hoverImage?: string;
}

export default function ProductCard({ id, name, price, originalPrice, image }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <div className={styles.imagePlaceholder} style={{ background: image }}></div>
                {/* In real app, use Next.js Image with hover state */}

                <div className={styles.actions}>
                    <button className={styles.actionBtn} aria-label="Add to Wishlist">
                        <Heart size={18} />
                    </button>
                    <button className={styles.actionBtn} aria-label="Quick View">
                        <Eye size={18} />
                    </button>
                </div>

                <button className={styles.addToCartBtn}>
                    <ShoppingBag size={16} />
                    Add to Cart
                </button>
            </div>

            <div className={styles.details}>
                <Link href={`/product/${id}`} className={styles.name}>
                    {name}
                </Link>
                <div className={styles.priceContainer}>
                    <span className={styles.price}>₹{price.toLocaleString()}</span>
                    {originalPrice && (
                        <span className={styles.originalPrice}>₹{originalPrice.toLocaleString()}</span>
                    )}
                </div>
            </div>
        </div>
    );
}
