'use client';

import { useState } from 'react';
import FilterSidebar from '@/components/shop/FilterSidebar';
import ProductCard from '@/components/product/ProductCard';
import { Grid3x3, LayoutGrid, List } from 'lucide-react';
import styles from './page.module.css';

const products = [
    { id: '1', name: 'Diamond Solitaire Ring', price: 89999, originalPrice: 99999, image: 'linear-gradient(to bottom right, #e0e0e0, #ffffff)' },
    { id: '2', name: 'Gold Layered Necklace', price: 45000, image: 'linear-gradient(to bottom right, #f3e5f5, #ffffff)' },
    { id: '3', name: 'Pearl Drop Earrings', price: 12500, image: 'linear-gradient(to bottom right, #e1f5fe, #ffffff)' },
    { id: '4', name: 'Rose Gold Bracelet', price: 32000, originalPrice: 38000, image: 'linear-gradient(to bottom right, #fbe9e7, #ffffff)' },
    { id: '5', name: 'Emerald Pendant', price: 55000, image: 'linear-gradient(to bottom right, #e8f5e9, #ffffff)' },
    { id: '6', name: 'Platinum Band', price: 65000, image: 'linear-gradient(to bottom right, #eceff1, #ffffff)' },
    { id: '7', name: 'Sapphire Studs', price: 28000, originalPrice: 32000, image: 'linear-gradient(to bottom right, #e3f2fd, #ffffff)' },
    { id: '8', name: 'Traditional Jhumkas', price: 75000, image: 'linear-gradient(to bottom right, #fff8e1, #ffffff)' },
    { id: '9', name: 'Ruby Ring', price: 95000, image: 'linear-gradient(to bottom right, #fce4ec, #ffffff)' },
    { id: '10', name: 'Gold Chain', price: 38000, image: 'linear-gradient(to bottom right, #fff3e0, #ffffff)' },
    { id: '11', name: 'Diamond Studs', price: 42000, image: 'linear-gradient(to bottom right, #f1f8e9, #ffffff)' },
    { id: '12', name: 'Silver Anklet', price: 8500, image: 'linear-gradient(to bottom right, #fafafa, #ffffff)' },
];

export default function ShopPage() {
    const [viewMode, setViewMode] = useState<'grid-3' | 'grid-4' | 'list'>('grid-4');

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                {/* Page Header */}
                <div className={styles.pageHeader}>
                    <div>
                        <h1 className={styles.pageTitle}>Shop All Jewelry</h1>
                        <p className={styles.breadcrumb}>Home &gt; Shop</p>
                    </div>

                    <div className={styles.controls}>
                        {/* View Toggle */}
                        <div className={styles.viewToggle}>
                            <button
                                className={`${styles.viewBtn} ${viewMode === 'grid-3' ? styles.active : ''}`}
                                onClick={() => setViewMode('grid-3')}
                                aria-label="3 column grid"
                            >
                                <Grid3x3 size={18} />
                            </button>
                            <button
                                className={`${styles.viewBtn} ${viewMode === 'grid-4' ? styles.active : ''}`}
                                onClick={() => setViewMode('grid-4')}
                                aria-label="4 column grid"
                            >
                                <LayoutGrid size={18} />
                            </button>
                            <button
                                className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
                                onClick={() => setViewMode('list')}
                                aria-label="List view"
                            >
                                <List size={18} />
                            </button>
                        </div>

                        {/* Sort Dropdown */}
                        <select className={styles.sortSelect}>
                            <option>Featured</option>
                            <option>Newest</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Best Selling</option>
                        </select>
                    </div>
                </div>

                {/* Main Content */}
                <div className={styles.content}>
                    <FilterSidebar />

                    <div className={styles.productsSection}>
                        <div className={`${styles.productGrid} ${styles[viewMode]}`}>
                            {products.map((product) => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className={styles.pagination}>
                            <button className={styles.pageBtn}>Previous</button>
                            <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
                            <button className={styles.pageBtn}>2</button>
                            <button className={styles.pageBtn}>3</button>
                            <button className={styles.pageBtn}>Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
