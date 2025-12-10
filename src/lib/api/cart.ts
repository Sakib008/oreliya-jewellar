import { supabase } from '@/lib/supabase';

export async function getCartItems(userId: string) {
    const { data, error } = await supabase
        .from('cart_items')
        .select('*, products(*)')
        .eq('user_id', userId);

    if (error) throw error;
    return data || [];
}

export async function addToCart(userId: string, productId: string, quantity: number = 1) {
    // Check if exists
    const { data: existing } = await supabase
        .from('cart_items')
        .select('quantity')
        .eq('user_id', userId)
        .eq('product_id', productId)
        .single();

    if (existing) {
        // Update quantity
        const { error } = await supabase
            .from('cart_items')
            .update({ quantity: existing.quantity + quantity })
            .eq('user_id', userId)
            .eq('product_id', productId);

        if (error) throw error;
    } else {
        // Insert
        const { error } = await supabase
            .from('cart_items')
            .insert({ user_id: userId, product_id: productId, quantity });

        if (error) throw error;
    }
}

export async function updateCartQuantity(userId: string, productId: string, quantity: number) {
    if (quantity <= 0) {
        return removeFromCart(userId, productId);
    }

    const { error } = await supabase
        .from('cart_items')
        .update({ quantity })
        .eq('user_id', userId)
        .eq('product_id', productId);

    if (error) throw error;
}

export async function removeFromCart(userId: string, productId: string) {
    const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', userId)
        .eq('product_id', productId);

    if (error) throw error;
}
