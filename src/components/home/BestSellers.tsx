'use client';

import ProductCard from '../product/ProductCard';
import styles from './BestSellers.module.css';

const products = [
    { id: '1', name: 'Diamond Solitaire Ring', price: 89999, originalPrice: 99999, image: 'linear-gradient(to bottom right, #e0e0e0, #ffffff)' },
    { id: '2', name: 'Gold Layered Necklace', price: 45000, image: 'linear-gradient(to bottom right, #f3e5f5, #ffffff)' },
    { id: '3', name: 'Pearl Drop Earrings', price: 12500, image: 'linear-gradient(to bottom right, #e1f5fe, #ffffff)' },
    { id: '4', name: 'Rose Gold Bracelet', price: 32000, originalPrice: 38000, image: 'linear-gradient(to bottom right, #fbe9e7, #ffffff)' },
    { id: '5', name: 'Emerald Pendant', price: 55000, image: 'linear-gradient(to bottom right, #e8f5e9, #ffffff)' },
    { id: '6', name: 'Platinum Band', price: 65000, image: 'linear-gradient(to bottom right, #eceff1, #ffffff)' },
    { id: '7', name: 'Sapphire Studs', price: 28000, originalPrice: 32000, image: 'linear-gradient(to bottom right, #e3f2fd, #ffffff)' },
    { id: '8', name: 'Traditional Jhumkas', price: 75000, image: 'linear-gradient(to bottom right, #fff8e1, #ffffff)' },
];

export default function BestSellers() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.heading}>Bestsellers of the Month</h2>
                <div className={styles.grid}>
                    {products.map((product) => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
