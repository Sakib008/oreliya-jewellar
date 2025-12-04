'use client';

import styles from './NewsletterSignup.module.css';

export default function NewsletterSignup() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <h2 className={styles.heading}>Join the Oreliya Family</h2>
                    <p className={styles.subtext}>
                        Subscribe to receive updates, access to exclusive deals, and more.
                        Get 10% off your first order.
                    </p>
                    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className={styles.input}
                            required
                        />
                        <button type="submit" className={styles.button}>
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
