import { Instagram } from 'lucide-react';
import styles from './InstagramGallery.module.css';
import { getInstagramPosts, InstagramPost } from '@/lib/api/instagram';

const placeholders = [
    { id: '1', media_url: 'linear-gradient(to bottom right, #f8f9fa, #e9ecef)', caption: 'Follow us on Instagram' },
    { id: '2', media_url: 'linear-gradient(to bottom right, #e9ecef, #dee2e6)', caption: 'Follow us on Instagram' },
    { id: '3', media_url: 'linear-gradient(to bottom right, #dee2e6, #ced4da)', caption: 'Follow us on Instagram' },
    { id: '4', media_url: 'linear-gradient(to bottom right, #ced4da, #adb5bd)', caption: 'Follow us on Instagram' },
    { id: '5', media_url: 'linear-gradient(to bottom right, #adb5bd, #6c757d)', caption: 'Follow us on Instagram' },
    { id: '6', media_url: 'linear-gradient(to bottom right, #6c757d, #495057)', caption: 'Follow us on Instagram' },
    { id: '7', media_url: 'linear-gradient(to bottom right, #495057, #343a40)', caption: 'Follow us on Instagram' },
    { id: '8', media_url: 'linear-gradient(to bottom right, #343a40, #212529)', caption: 'Follow us on Instagram' },
];

export default async function InstagramGallery() {
    let posts: InstagramPost[] = [];

    try {
        posts = await getInstagramPosts();
    } catch (error) {
        console.error('Error loading instagram posts:', error);
    }

    const displayPosts = posts.length > 0 ? posts : placeholders;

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
                    {displayPosts.map((post) => (
                        <a
                            key={post.id}
                            href={post.permalink || 'https://instagram.com'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.item}
                        >
                            {post.media_type === 'VIDEO' ? (
                                <video
                                    src={post.media_url}
                                    className={styles.media}
                                    muted
                                    loop
                                    playsInline
                                // autoPlay (optional, might affect performance)
                                />
                            ) : post.media_url.startsWith('http') ? (
                                <img
                                    src={post.media_url}
                                    alt={post.caption || 'Instagram Post'}
                                    className={styles.media}
                                    loading="lazy"
                                />
                            ) : (
                                <div className={styles.imagePlaceholder} style={{ background: post.media_url }}></div>
                            )}

                            <div className={styles.overlay}>
                                <Instagram size={24} color="#fff" />
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
