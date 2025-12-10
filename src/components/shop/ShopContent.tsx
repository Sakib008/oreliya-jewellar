'use client';

import { useState } from 'react';
import ProductCard from '@/components/product/ProductCard';
import ShopControls from './ShopControls'; // Reuse the one I created (move logic if needed)
// Wait, ShopControls handled routing, but View Toggle is local state. 
// I should merge them or pass props.
// Let's rewrite ShopControls inside this file or import and adapt.
// Ideally ShopControls handles Sort (URL) and View (Prop).

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Grid3x3, LayoutGrid, List } from 'lucide-react';
import styles from '@/app/shop/page.module.css';
import { Product } from '@/lib/api/products';

type ShopContentProps = {
    products: Product[];
    currentSort: string;
};

export default function ShopContent({ products, currentSort }: ShopContentProps) {
    const [viewMode, setViewMode] = useState<'grid-3' | 'grid-4' | 'list'>('grid-4');
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('sort', e.target.value);
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <div className={styles.productsSection}>
            {/* Controls inside content area for layout */}
            <div className={styles.pageHeader} style={{ marginBottom: '24px', justifyContent: 'flex-end' }}>
                <div className={styles.controls}>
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

                    <select
                        className={styles.sortSelect}
                        onChange={handleSortChange}
                        value={currentSort}
                    >
                        <option value="Featured">Featured</option>
                        <option value="Newest">Newest</option>
                        <option value="Price: Low to High">Price: Low to High</option>
                        <option value="Price: High to Low">Price: High to Low</option>
                        <option value="Best Selling">Best Selling</option>
                    </select>
                </div>
            </div>

            {products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters</p>
                </div>
            ) : (
                <>
                    <div className={`${styles.productGrid} ${styles[viewMode]}`}>
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                name={product.name}
                                price={product.price}
                                originalPrice={product.original_price || undefined}
                                image={product.image}
                            />
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    <PaginationControls />
                </>
            )}
        </div>
    );
}

function PaginationControls() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const page = Number(searchParams.get('page')) || 1;

    const changePage = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', newPage.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '40px' }}>
            <button
                disabled={page <= 1}
                onClick={() => changePage(page - 1)}
                style={{
                    padding: '8px 16px',
                    border: '1px solid #ddd',
                    background: page <= 1 ? '#f5f5f5' : 'white',
                    cursor: page <= 1 ? 'not-allowed' : 'pointer',
                    borderRadius: '4px'
                }}
            >
                Previous
            </button>

            <div style={{ display: 'flex', alignItems: 'center', fontWeight: 'bold' }}>
                Page {page}
            </div>

            <button
                onClick={() => changePage(page + 1)}
                // Disabled state requires total count passed from server, skipped for simple infinite-like pagination or next-only
                // Ideal implementation passes 'count' prop to ShopContent
                style={{
                    padding: '8px 16px',
                    border: '1px solid #ddd',
                    background: 'white',
                    cursor: 'pointer',
                    borderRadius: '4px'
                }}
            >
                Next
            </button>
        </div>
    );
}
