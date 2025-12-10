'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Grid3x3, LayoutGrid, List } from 'lucide-react';
import styles from '@/app/shop/page.module.css';

type ShopControlsProps = {
    viewMode: 'grid-3' | 'grid-4' | 'list';
    setViewMode: (mode: 'grid-3' | 'grid-4' | 'list') => void;
};

export default function ShopControls({ viewMode, setViewMode }: ShopControlsProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('sort', e.target.value);
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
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
            <select
                className={styles.sortSelect}
                onChange={handleSortChange}
                defaultValue={searchParams.get('sort') || 'Featured'}
            >
                <option value="Featured">Featured</option>
                <option value="Newest">Newest</option>
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
                <option value="Best Selling">Best Selling</option>
            </select>
        </div>
    );
}
