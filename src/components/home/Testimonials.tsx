'use client';

import { Star } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        id: 1,
        name: 'Priya Sharma',
        location: 'Mumbai',
        rating: 5,
        text: "The craftsmanship is absolutely stunning. I ordered a custom engagement ring and it exceeded all my expectations. The team was so helpful throughout the design process.",
        image: 'linear-gradient(to bottom right, #ffecd2 0%, #fcb69f 100%)',
        product: 'Custom Diamond Ring'
    },
    {
        id: 2,
        name: 'Anjali Gupta',
        location: 'Delhi',
        rating: 5,
        text: "I've never seen such beautiful traditional designs with a modern touch. The necklace I bought for my sister's wedding was the talk of the evening!",
        image: 'linear-gradient(to top, #a18cd1 0%, #fbc2eb 100%)',
        product: 'Heritage Gold Necklace'
    },
    {
        id: 3,
        name: 'Meera Reddy',
        location: 'Bangalore',
        rating: 5,
        text: "Excellent service and premium quality. The packaging itself was an experience. Will definitely be coming back for more.",
        image: 'linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)',
        product: 'Solitaire Studs'
    }
];

export default function Testimonials() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.heading}>Loved by Our Customers</h2>
                <div className={styles.grid}>
                    {testimonials.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <div className={styles.header}>
                                <div className={styles.avatar} style={{ background: item.image }}></div>
                                <div>
                                    <h3 className={styles.name}>{item.name}</h3>
                                    <p className={styles.location}>{item.location}</p>
                                </div>
                            </div>
                            <div className={styles.rating}>
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="#C9A760" color="#C9A760" />
                                ))}
                            </div>
                            <p className={styles.text}>"{item.text}"</p>
                            <p className={styles.product}>Purchased: {item.product}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
