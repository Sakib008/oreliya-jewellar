import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createClient } from '@supabase/supabase-js';

// Admin client to fetch prices securely
const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! // Need service role for admin access usually, or just anon if RLS allows read
);

// Actually, anon key is fine for reading public products
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
    try {
        const { items, userId, email } = await req.json();

        if (!items || items.length === 0) {
            return NextResponse.json({ error: 'No items in cart' }, { status: 400 });
        }

        // 1. Fetch real product prices from DB
        const productIds = items.map((item: any) => item.product_id);
        const { data: products, error } = await supabase
            .from('products')
            .select('id, name, price, image')
            .in('id', productIds);

        if (error || !products) {
            console.error('Error fetching products:', error);
            return NextResponse.json({ error: 'Failed to validate products' }, { status: 500 });
        }

        // 2. Build Stripe Line Items
        const line_items = items.map((item: any) => {
            const product = products.find((p) => p.id === item.product_id);
            if (!product) return null;

            return {
                price_data: {
                    currency: 'inr',
                    product_data: {
                        name: product.name,
                        images: product.image.startsWith('http') ? [product.image] : [],
                        // If gradient placeholder, stripe might not show image, which is fine
                    },
                    unit_amount: Math.round(product.price * 100), // Stripe expects paisa/cents
                },
                quantity: item.quantity,
            };
        }).filter(Boolean);

        // 3. Create Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items,
            mode: 'payment',
            success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/account?success=true`,
            cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/cart?canceled=true`,
            customer_email: email,
            metadata: {
                userId,
                cartItems: JSON.stringify(items.map((i: any) => ({ id: i.product_id, q: i.quantity, p: i.products.price })))
                // Storing simplified items in metadata for webhook to retrieve
                // Note: Metadata has size limits. For large carts, store order in DB first as 'pending' and pass order_id
            },
        });

        return NextResponse.json({ sessionId: session.id });
    } catch (err: any) {
        console.error('Stripe Checkout Error:', err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
