'use client';

import Link from 'next/link';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import styles from './ProductCard.module.css';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    hoverImage?: string;
}

export default function ProductCard({ id, name, price, originalPrice, image }: ProductCardProps) {
    const { wishlistIds, toggleWishlist } = useWishlist();
    const { addItem } = useCart();
    const [adding, setAdding] = useState(false);

    const isWishlisted = wishlistIds.has(id);

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(id);
    };

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setAdding(true);
        await addItem(id);
        setAdding(false);
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <div className={styles.imagePlaceholder} style={{ background: image }}></div>

                <div className={styles.actions}>
                    <button
                        className={`${styles.actionBtn} ${isWishlisted ? styles.active : ''}`}
                        aria-label="Add to Wishlist"
                        onClick={handleWishlist}
                    >
                        <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} color={isWishlisted ? '#e53935' : 'currentColor'} />
                    </button>
                    <button className={styles.actionBtn} aria-label="Quick View">
                        <Eye size={18} />
                    </button>
                </div>

                <button
                    className={styles.addToCartBtn}
                    onClick={handleAddToCart}
                    disabled={adding}
                >
                    {adding ? <Check size={16} /> : <ShoppingBag size={16} />}
                    {adding ? 'Added' : 'Add to Cart'}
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
