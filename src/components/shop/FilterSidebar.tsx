'use client';

import { useState } from 'react';
import styles from './FilterSidebar.module.css';

const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Bangles'];
const metals = ['Gold 14K', 'Gold 18K', 'Gold 22K', 'Silver', 'Platinum', 'Rose Gold'];
const gemstones = ['Diamond', 'Ruby', 'Emerald', 'Sapphire', 'Pearl', 'None'];

export default function FilterSidebar() {
    const [priceRange, setPriceRange] = useState([5000, 500000]);

    return (
        <aside className={styles.sidebar}>
            <div className={styles.header}>
                <h3>Filters</h3>
                <button className={styles.clearBtn}>Clear All</button>
            </div>

            {/* Category Filter */}
            <div className={styles.filterGroup}>
                <h4 className={styles.filterTitle}>Category</h4>
                <div className={styles.checkboxGroup}>
                    {categories.map((cat) => (
                        <label key={cat} className={styles.checkbox}>
                            <input type="checkbox" />
                            <span>{cat}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div className={styles.filterGroup}>
                <h4 className={styles.filterTitle}>Price Range</h4>
                <div className={styles.priceRange}>
                    <input
                        type="range"
                        min="5000"
                        max="500000"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className={styles.rangeSlider}
                    />
                    <div className={styles.priceLabels}>
                        <span>₹{priceRange[0].toLocaleString()}</span>
                        <span>₹{priceRange[1].toLocaleString()}</span>
                    </div>
                </div>
            </div>

            {/* Metal Type */}
            <div className={styles.filterGroup}>
                <h4 className={styles.filterTitle}>Metal Type</h4>
                <div className={styles.checkboxGroup}>
                    {metals.map((metal) => (
                        <label key={metal} className={styles.checkbox}>
                            <input type="checkbox" />
                            <span>{metal}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Gemstone */}
            <div className={styles.filterGroup}>
                <h4 className={styles.filterTitle}>Gemstone</h4>
                <div className={styles.checkboxGroup}>
                    {gemstones.map((gem) => (
                        <label key={gem} className={styles.checkbox}>
                            <input type="checkbox" />
                            <span>{gem}</span>
                        </label>
                    ))}
                </div>
            </div>

            <button className={styles.applyBtn}>Apply Filters</button>
        </aside>
    );
}
