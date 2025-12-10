import { supabase } from '@/lib/supabase';

export async function getWishlistItems(userId: string) {
    const { data, error } = await supabase
        .from('wishlist_items')
        .select('*, products(*)')
        .eq('user_id', userId);

    if (error) throw error;
    return data || [];
}

export async function addToWishlist(userId: string, productId: string) {
    const { error } = await supabase
        .from('wishlist_items')
        .insert({ user_id: userId, product_id: productId });

    if (error) throw error;
}

export async function removeFromWishlist(userId: string, productId: string) {
    const { error } = await supabase
        .from('wishlist_items')
        .delete()
        .eq('user_id', userId)
        .eq('product_id', productId);

    if (error) throw error;
}
