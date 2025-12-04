'use client';

import { User, Package, Heart, MapPin, Settings } from 'lucide-react';
import styles from './page.module.css';

export default function AccountPage() {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div className={styles.userInfo}>
                        <div className={styles.avatar}>
                            <User size={40} />
                        </div>
                        <div>
                            <h1 className={styles.userName}>Welcome, Guest</h1>
                            <p className={styles.userEmail}>Please log in to view your account</p>
                        </div>
                    </div>
                </div>

                <div className={styles.grid}>
                    <div className={styles.card}>
                        <div className={styles.cardIcon}>
                            <Package size={24} />
                        </div>
                        <h3>My Orders</h3>
                        <p>Track and manage your orders</p>
                        <span className={styles.count}>0 orders</span>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.cardIcon}>
                            <Heart size={24} />
                        </div>
                        <h3>Wishlist</h3>
                        <p>View your saved items</p>
                        <span className={styles.count}>3 items</span>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.cardIcon}>
                            <MapPin size={24} />
                        </div>
                        <h3>Addresses</h3>
                        <p>Manage delivery addresses</p>
                        <span className={styles.count}>0 saved</span>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.cardIcon}>
                            <Settings size={24} />
                        </div>
                        <h3>Settings</h3>
                        <p>Account preferences</p>
                    </div>
                </div>

                <div className={styles.loginPrompt}>
                    <h2>Sign in to access your account</h2>
                    <p>Track orders, save favorites, and enjoy a personalized shopping experience</p>
                    <button className={styles.loginBtn}>Sign In / Sign Up</button>
                </div>
            </div>
        </div>
    );
}
