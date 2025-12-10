'use client';

import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import styles from './page.module.css';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function AccountPage() {
    const { user, signOut, loading: authLoading } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [orders, setOrders] = useState<any[]>([]);
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const success = searchParams.get('success');

    useEffect(() => {
        if (!user && !authLoading) {
            router.push('/login');
            return;
        }

        if (user) {
            fetchData();
        }
    }, [user, authLoading]);

    const fetchData = async () => {
        if (!user) return;
        try {
            // Fetch Profile
            const { data: profileData } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            setProfile(profileData);

            // Fetch Orders
            const { data: ordersData } = await supabase
                .from('orders')
                .select(`
                    *,
                    order_items (
                        *,
                        products (name)
                    )
                `)
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            setOrders(ordersData || []);
        } catch (error) {
            console.error('Error fetching data', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        const formData = new FormData(e.target as HTMLFormElement);
        const updates = {
            full_name: formData.get('full_name'),
            phone: formData.get('phone'),
            address_line1: formData.get('address_line1'),
            city: formData.get('city'),
            state: formData.get('state'),
            updated_at: new Date(),
        };

        const { error } = await supabase
            .from('profiles')
            .update(updates)
            .eq('id', user.id);

        if (error) {
            alert('Error updating profile');
        } else {
            alert('Profile updated successfully');
            fetchData();
        }
    };

    if (authLoading || loading) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading...</div>;

    return (
        <div className={styles.page}>
            <div className="container">
                {success && (
                    <div className={styles.successMessage}>
                        <h2>Payment Successful! 🎉</h2>
                        <p>Thank you for your purchase. A confirmation email has been sent.</p>
                    </div>
                )}

                <h1 className={styles.title}>My Account</h1>

                <div className={styles.grid}>
                    {/* Profile Section */}
                    <div className={styles.card}>
                        <h2 className={styles.cardTitle}>Profile Details</h2>
                        <form onSubmit={handleUpdateProfile}>
                            <div className={styles.formGroup}>
                                <label>Email</label>
                                <input className={styles.input} type="email" value={user?.email} disabled style={{ background: '#eee' }} />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Full Name</label>
                                <input
                                    className={styles.input}
                                    name="full_name"
                                    defaultValue={profile?.full_name || user?.user_metadata?.full_name}
                                    placeholder="Your Name"
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Phone</label>
                                <input
                                    className={styles.input}
                                    name="phone"
                                    defaultValue={profile?.phone}
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Address</label>
                                <input
                                    className={styles.input}
                                    name="address_line1"
                                    defaultValue={profile?.address_line1}
                                    placeholder="Street Address"
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <div className={styles.formGroup}>
                                    <label>City</label>
                                    <input
                                        className={styles.input}
                                        name="city"
                                        defaultValue={profile?.city}
                                        placeholder="City"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>State</label>
                                    <input
                                        className={styles.input}
                                        name="state"
                                        defaultValue={profile?.state}
                                        placeholder="State"
                                    />
                                </div>
                            </div>
                            <button type="submit" className={styles.btn}>Save Changes</button>
                        </form>

                        <button onClick={signOut} className={`${styles.btn} ${styles.signOutBtn}`}>Sign Out</button>
                    </div>

                    {/* Orders Section */}
                    <div className={styles.card}>
                        <h2 className={styles.cardTitle}>Order History</h2>
                        {orders.length === 0 ? (
                            <p>No orders yet. <Link href="/shop" style={{ color: 'var(--color-secondary)', textDecoration: 'underline' }}>Start Shopping</Link></p>
                        ) : (
                            <div className={styles.orderList}>
                                {orders.map((order) => (
                                    <div key={order.id} className={styles.orderCard}>
                                        <div className={styles.orderHeader}>
                                            <span>#{order.id.slice(0, 8).toUpperCase()}</span>
                                            <span className={`${styles.orderStatus} ${styles[`status-${order.status}`]}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#666' }}>
                                            <span>{new Date(order.created_at).toLocaleDateString()}</span>
                                            <span>₹{order.total_amount.toLocaleString()}</span>
                                        </div>
                                        <div className={styles.orderItems}>
                                            {order.order_items.map((item: any) => (
                                                <div key={item.id} className={styles.orderItem}>
                                                    <span>{item.products?.name} x{item.quantity}</span>
                                                    <span>₹{(item.unit_price * item.quantity).toLocaleString()}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
