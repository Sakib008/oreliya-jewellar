import Link from 'next/link';
import { Search, Heart, ShoppingBag, User } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">
                        <h1>Oreliya</h1>
                    </Link>
                </div>

                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/shop" className={styles.navLink}>Shop</Link>
                    <Link href="/collections" className={styles.navLink}>Collections</Link>
                    <Link href="/custom-designer" className={styles.navLink}>Design Your Own</Link>
                    <Link href="/about" className={styles.navLink}>About Us</Link>
                </nav>

                <div className={styles.actions}>
                    <button className={styles.iconBtn} aria-label="Search">
                        <Search size={20} />
                    </button>
                    <Link href="/wishlist" className={styles.iconBtn} aria-label="Wishlist">
                        <Heart size={20} />
                    </Link>
                    <Link href="/cart" className={styles.iconBtn} aria-label="Cart">
                        <ShoppingBag size={20} />
                    </Link>
                    <Link href="/account" className={styles.iconBtn} aria-label="Account">
                        <User size={20} />
                    </Link>
                </div>
            </div>
        </header>
    );
}
