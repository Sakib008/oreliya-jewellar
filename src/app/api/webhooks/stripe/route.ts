import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createClient } from '@supabase/supabase-js';
import { sendEmail } from '@/lib/email';
import { getOrderConfirmationTemplate } from '@/lib/email-templates';

// Admin access for webhook
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
    const body = await req.text();
    const sig = req.headers.get('stripe-signature')!;

    let event;

    try {
        event = stripe.webhooks.constructEvent(body, sig, endpointSecret!);
    } catch (err: any) {
        console.error(`Webhook Error: ${err.message}`);
        return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as any;
        const { userId, cartItems } = session.metadata;
        const totalAmount = session.amount_total / 100; //Convert cents to unit
        const items = JSON.parse(cartItems);

        // 1. Create Order
        const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert({
                user_id: userId,
                status: 'paid',
                total_amount: totalAmount,
                stripe_session_id: session.id,
                shipping_address: session.shipping_details?.address || {},  // Stripe collects address usually
                currency: session.currency
            })
            .select()
            .single();

        if (orderError) {
            console.error('Error creating order:', orderError);
            return NextResponse.json({ error: 'Order creation failed' }, { status: 500 });
        }

        // 2. Create Order Items
        const orderItemsData = items.map((item: any) => ({
            order_id: order.id,
            product_id: item.id,
            quantity: item.q,
            unit_price: item.p
        }));

        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItemsData);

        if (itemsError) {
            console.error('Error creating order items:', itemsError);
            // Non-fatal? We charged the user. We should log this strictly.
        }

        // 3. Clear Cart
        await supabase.from('cart_items').delete().eq('user_id', userId);

        // 4. Send Email
        // Fetch product names for email
        const productIds = items.map((i: any) => i.id);
        const { data: products } = await supabase.from('products').select('id, name').in('id', productIds);

        const emailItems = items.map((item: any) => {
            const p = products?.find(prod => prod.id === item.id);
            return {
                name: p?.name || 'Product',
                quantity: item.q,
                price: item.p
            };
        });

        if (session.customer_details?.email) {
            await sendEmail({
                to: session.customer_details.email,
                subject: 'Order Confirmation - Oreliya Jewelry',
                html: getOrderConfirmationTemplate(order.id, totalAmount, emailItems)
            });
        }
    }

    return NextResponse.json({ received: true });
}
