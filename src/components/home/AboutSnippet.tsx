'use client';

import Link from 'next/link';
import styles from './AboutSnippet.module.css';

export default function AboutSnippet() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.imageCol}>
                    <div className={styles.imagePlaceholder}>
                        {/* Replace with actual image later */}
                    </div>
                </div>

                <div className={styles.contentCol}>
                    <h2 className={styles.heading}>Crafted with Love, Worn with Pride</h2>
                    <p className={styles.description}>
                        At Oreliya, we believe that jewelry is more than just an accessory; it's a reflection of your unique story.
                        Our master artisans blend traditional techniques with modern aesthetics to create pieces that transcend time.
                        Every curve is shaped by hand, ensuring that your jewelry is as unique as you are.
                    </p>
                    <Link href="/about" className={styles.ctaBtn}>
                        Our Story
                    </Link>
                </div>
            </div>
        </section>
    );
}
