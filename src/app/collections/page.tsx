import Link from 'next/link';
import styles from './page.module.css';

const collections = [
    {
        id: 'bridal',
        name: 'Bridal Elegance',
        description: 'Timeless pieces for your forever moment',
        image: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)',
        link: '/shop?category=bridal'
    },
    {
        id: 'contemporary',
        name: 'Contemporary Minimalist',
        description: 'Modern designs for everyday elegance',
        image: 'linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)',
        link: '/shop?category=contemporary'
    },
    {
        id: 'heritage',
        name: 'Heritage Treasures',
        description: 'Traditional craftsmanship meets modern aesthetics',
        image: 'linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%)',
        link: '/shop?category=heritage'
    },
    {
        id: 'daily',
        name: 'Daily Luxe',
        description: 'Effortless luxury for every day',
        image: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)',
        link: '/shop?category=daily'
    },
    {
        id: 'rings',
        name: 'Rings Collection',
        description: 'From solitaires to statement pieces',
        image: 'linear-gradient(to right, #fa709a 0%, #fee140 100%)',
        link: '/shop?category=rings'
    },
    {
        id: 'necklaces',
        name: 'Necklaces',
        description: 'Elegant chains and pendants',
        image: 'linear-gradient(to right, #30cfd0 0%, #330867 100%)',
        link: '/shop?category=necklaces'
    },
    {
        id: 'earrings',
        name: 'Earrings',
        description: 'Studs, drops, and hoops',
        image: 'linear-gradient(to right, #a8edea 0%, #fed6e3 100%)',
        link: '/shop?category=earrings'
    },
    {
        id: 'bracelets',
        name: 'Bracelets & Bangles',
        description: 'Wrist adornments that make a statement',
        image: 'linear-gradient(to right, #ff9a9e 0%, #fecfef 100%)',
        link: '/shop?category=bracelets'
    }
];

export default function CollectionsPage() {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Our Collections</h1>
                    <p className={styles.subtitle}>
                        Explore our curated collections, each telling a unique story of craftsmanship and elegance
                    </p>
                </div>

                <div className={styles.grid}>
                    {collections.map((collection) => (
                        <Link
                            key={collection.id}
                            href={collection.link}
                            className={styles.card}
                            style={{ background: collection.image }}
                        >
                            <div className={styles.overlay}></div>
                            <div className={styles.content}>
                                <h2 className={styles.cardTitle}>{collection.name}</h2>
                                <p className={styles.cardDescription}>{collection.description}</p>
                                <span className={styles.exploreBtn}>Explore Collection →</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
