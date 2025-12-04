'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import Hero3D from './Hero3D';
import styles from './Hero.module.css';

export default function Hero() {
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.hero-animate',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 0.5 }
            );
        }, contentRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className={styles.hero}>
            <Hero3D />
            <div className={styles.overlay}>
                <div className={styles.container} ref={contentRef}>
                    <h1 className={`${styles.headline} hero-animate`}>Craft Your Forever</h1>
                    <p className={`${styles.subheading} hero-animate`}>
                        Handcrafted Luxury Jewelry & Custom Creations Since 2025
                    </p>
                    <div className={`${styles.ctaGroup} hero-animate`}>
                        <Link href="/collections" className={styles.primaryBtn}>
                            Explore Collections
                        </Link>
                        <Link href="/custom-designer" className={styles.secondaryBtn}>
                            Design Your Own
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
