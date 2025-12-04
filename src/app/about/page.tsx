import styles from './page.module.css';

export default function AboutPage() {
    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>The Oreliya Story</h1>
                    <p className={styles.heroSubtitle}>
                        Blending Heritage Craftsmanship with Modern Design Since 2025
                    </p>
                </div>
            </section>

            <div className={styles.container}>
                {/* Story Section */}
                <section className={styles.storySection}>
                    <h2 className={styles.sectionTitle}>Our Journey</h2>
                    <div className={styles.storyGrid}>
                        <div className={styles.storyText}>
                            <p>
                                Oreliya was born from a passion for creating jewelry that tells a story.
                                Founded in 2025, we set out to bridge the gap between traditional craftsmanship
                                and contemporary design, creating pieces that are both timeless and modern.
                            </p>
                            <p>
                                Every piece of jewelry we create is a labor of love, handcrafted by master artisans
                                who have honed their skills over decades. We believe that jewelry is more than just
                                an accessory—it's a celebration of life's most precious moments.
                            </p>
                        </div>
                        <div className={styles.storyImage}>
                            <div className={styles.imagePlaceholder}></div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className={styles.valuesSection}>
                    <h2 className={styles.sectionTitle}>Our Values</h2>
                    <div className={styles.valuesGrid}>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon}>✨</div>
                            <h3>Craftsmanship</h3>
                            <p>Every piece handcrafted by master artisans with decades of experience</p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon}>💎</div>
                            <h3>Authenticity</h3>
                            <p>100% BIS Hallmarked & Certified with complete transparency</p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon}>🌿</div>
                            <h3>Sustainability</h3>
                            <p>Ethically sourced materials and recycled metals</p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon}>🎨</div>
                            <h3>Innovation</h3>
                            <p>Blending traditional techniques with modern design</p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className={styles.ctaSection}>
                    <h2>Ready to Create Your Masterpiece?</h2>
                    <a href="/custom-designer" className={styles.ctaBtn}>Start Designing</a>
                </section>
            </div>
        </div>
    );
}
