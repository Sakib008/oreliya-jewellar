'use client';

import { Instagram } from 'lucide-react';
import styles from './InstagramGallery.module.css';

const posts = [
    { id: 1, image: 'linear-gradient(to bottom right, #f8f9fa, #e9ecef)', alt: 'Instagram post 1' },
    { id: 2, image: 'linear-gradient(to bottom right, #e9ecef, #dee2e6)', alt: 'Instagram post 2' },
    { id: 3, image: 'linear-gradient(to bottom right, #dee2e6, #ced4da)', alt: 'Instagram post 3' },
    { id: 4, image: 'linear-gradient(to bottom right, #ced4da, #adb5bd)', alt: 'Instagram post 4' },
    { id: 5, image: 'linear-gradient(to bottom right, #adb5bd, #6c757d)', alt: 'Instagram post 5' },
    { id: 6, image: 'linear-gradient(to bottom right, #6c757d, #495057)', alt: 'Instagram post 6' },
    { id: 7, image: 'linear-gradient(to bottom right, #495057, #343a40)', alt: 'Instagram post 7' },
    { id: 8, image: 'linear-gradient(to bottom right, #343a40, #212529)', alt: 'Instagram post 8' },
];

export default function InstagramGallery() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.heading}>Follow @oreliya.jewelry</h2>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.followBtn}>
                        <Instagram size={20} />
                        View on Instagram
                    </a>
                </div>

                <div className={styles.grid}>
                    {posts.map((post) => (
                        <div key={post.id} className={styles.item}>
                            <div className={styles.imagePlaceholder} style={{ background: post.image }}></div>
                            <div className={styles.overlay}>
                                <Instagram size={24} color="#fff" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
