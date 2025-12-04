import Link from 'next/link';
import styles from './FeaturedCollections.module.css';

const collections = [
    {
        id: 'bridal',
        name: 'Bridal Elegance',
        link: '/shop?category=bridal',
        className: styles.cardLarge, // Main feature
        bgClass: styles.bgBridal
    },
    {
        id: 'contemporary',
        name: 'Contemporary Minimalist',
        link: '/shop?category=contemporary',
        className: styles.cardMedium,
        bgClass: styles.bgContemporary
    },
    {
        id: 'heritage',
        name: 'Heritage Treasures',
        link: '/shop?category=heritage',
        className: styles.cardMedium,
        bgClass: styles.bgHeritage
    },
    {
        id: 'daily',
        name: 'Daily Luxe',
        link: '/shop?category=daily',
        className: styles.cardWide,
        bgClass: styles.bgDaily
    }
];

export default function FeaturedCollections() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.heading}>Signature Collections</h2>
                <div className={styles.grid}>
                    {collections.map((collection) => (
                        <div key={collection.id} className={`${styles.card} ${collection.className} ${collection.bgClass}`}>
                            <div className={styles.content}>
                                <h3 className={styles.cardTitle}>{collection.name}</h3>
                                <Link href={collection.link} className={styles.shopBtn}>
                                    Shop Now
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
