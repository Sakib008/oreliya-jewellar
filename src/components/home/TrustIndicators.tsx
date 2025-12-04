'use client';

import { Truck, ShieldCheck, Award, Gem, RotateCcw } from 'lucide-react';
import styles from './TrustIndicators.module.css';

const indicators = [
    { icon: Truck, text: 'Free Shipping Across India' },
    { icon: ShieldCheck, text: 'Lifetime Warranty' },
    { icon: Award, text: 'BIS Hallmarked' },
    { icon: Gem, text: 'Certified Diamonds' },
    { icon: RotateCcw, text: '30-Day Returns' },
];

export default function TrustIndicators() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {indicators.map((item, index) => (
                        <div key={index} className={styles.item}>
                            <div className={styles.iconWrapper}>
                                <item.icon size={24} strokeWidth={1.5} />
                            </div>
                            <span className={styles.text}>{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
