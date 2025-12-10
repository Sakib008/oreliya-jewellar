'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import styles from './FilterSidebar.module.css';

const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Bangles'];
const metals = ['Gold 14K', 'Gold 18K', 'Gold 22K', 'Silver', 'Platinum', 'Rose Gold'];
const gemstones = ['Diamond', 'Ruby', 'Emerald', 'Sapphire', 'Pearl', 'None'];

function SidebarContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const [priceRange, setPriceRange] = useState([5000, 500000]);

    // Sync local price state with URL on update
    useEffect(() => {
        const min = searchParams.get('minPrice');
        const max = searchParams.get('maxPrice');
        if (min || max) {
            setPriceRange([
                min ? Number(min) : 5000,
                max ? Number(max) : 500000
            ]);
        }
    }, [searchParams]);

    const updateFilter = (key: string, value: string | null) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value === null || value === 'All') {
            params.delete(key);
        } else {
            params.set(key, value);
        }

        params.delete('page'); // Reset page
        router.push(`${pathname}?${params.toString()}`);
    };

    const clearAll = () => {
        router.push(pathname);
        setPriceRange([5000, 500000]);
    };

    const handlePriceCommit = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('minPrice', priceRange[0].toString());
        params.set('maxPrice', priceRange[1].toString());
        params.delete('page');
        router.push(`${pathname}?${params.toString()}`);
    };

    const isChecked = (key: string, value: string) => {
        const param = searchParams.get(key);
        return param === value || (key === 'category' && value === 'All' && !param);
    };

    const handleCheckboxChange = (key: string, value: string) => {
        const current = searchParams.get(key);
        if (current === value) {
            updateFilter(key, null);
        } else {
            updateFilter(key, value);
        }
    };

    return (
        <aside className={styles.sidebar}>
            <div className={styles.header}>
                <h3>Filters</h3>
                <button className={styles.clearBtn} onClick={clearAll}>Clear All</button>
            </div>

            <div className={styles.filterGroup}>
                <h4 className={styles.filterTitle}>Category</h4>
                <div className={styles.checkboxGroup}>
                    {categories.map((cat) => (
                        <label key={cat} className={styles.checkbox}>
                            <input
                                type="checkbox"
                                checked={isChecked('category', cat)}
                                onChange={() => handleCheckboxChange('category', cat)}
                            />
                            <span>{cat}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className={styles.filterGroup}>
                <h4 className={styles.filterTitle}>Price Range</h4>
                <div className={styles.priceRange}>
                    <input
                        type="range"
                        min="5000"
                        max="500000"
                        step="1000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        onMouseUp={handlePriceCommit}
                        onTouchEnd={handlePriceCommit}
                        className={styles.rangeSlider}
                    />
                    <div className={styles.priceLabels}>
                        <span>₹{priceRange[0].toLocaleString()}</span>
                        <span>₹{priceRange[1].toLocaleString()}</span>
                    </div>
                </div>
            </div>

            <div className={styles.filterGroup}>
                <h4 className={styles.filterTitle}>Metal Type</h4>
                <div className={styles.checkboxGroup}>
                    {metals.map((metal) => (
                        <label key={metal} className={styles.checkbox}>
                            <input
                                type="checkbox"
                                checked={isChecked('metalType', metal)}
                                onChange={() => handleCheckboxChange('metalType', metal)}
                            />
                            <span>{metal}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className={styles.filterGroup}>
                <h4 className={styles.filterTitle}>Gemstone</h4>
                <div className={styles.checkboxGroup}>
                    {gemstones.map((gem) => (
                        <label key={gem} className={styles.checkbox}>
                            <input
                                type="checkbox"
                                checked={isChecked('gemstone', gem)}
                                onChange={() => handleCheckboxChange('gemstone', gem)}
                            />
                            <span>{gem}</span>
                        </label>
                    ))}
                </div>
            </div>
        </aside>
    );
}

export default function FilterSidebar() {
    return (
        <Suspense fallback={<div className={styles.sidebar}>Loading filters...</div>}>
            <SidebarContent />
        </Suspense>
    );
}
