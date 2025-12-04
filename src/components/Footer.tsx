import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.topSection}>
                    <div className={styles.brandCol}>
                        <h2 className={styles.logo}>Oreliya</h2>
                        <p className={styles.tagline}>Crafting your forever with timeless elegance and modern design.</p>
                        <div className={styles.socials}>
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div className={styles.linksCol}>
                        <h3>Shop</h3>
                        <ul>
                            <li><Link href="/shop">All Collections</Link></li>
                            <li><Link href="/shop?category=bridal">Bridal</Link></li>
                            <li><Link href="/shop?category=rings">Rings</Link></li>
                            <li><Link href="/shop?category=necklaces">Necklaces</Link></li>
                        </ul>
                    </div>

                    <div className={styles.linksCol}>
                        <h3>Company</h3>
                        <ul>
                            <li><Link href="/about">Our Story</Link></li>
                            <li><Link href="/craftsmanship">Craftsmanship</Link></li>
                            <li><Link href="/blog">Journal</Link></li>
                            <li><Link href="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className={styles.contactCol}>
                        <h3>Contact</h3>
                        <ul>
                            <li>
                                <MapPin size={16} />
                                <span>Connaught Place, New Delhi</span>
                            </li>
                            <li>
                                <Phone size={16} />
                                <span>+91 98765 43210</span>
                            </li>
                            <li>
                                <Mail size={16} />
                                <span>hello@oreliya.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottomSection}>
                    <p>&copy; {new Date().getFullYear()} Oreliya Jewelry. All rights reserved.</p>
                    <div className={styles.legalLinks}>
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
