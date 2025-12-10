'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { getWishlistItems, addToWishlist, removeFromWishlist } from '@/lib/api/wishlist';

type WishlistContextType = {
    wishlistIds: Set<string>;
    toggleWishlist: (productId: string) => Promise<void>;
    loading: boolean;
};

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) {
            setWishlistIds(new Set());
            return;
        }

        const fetchWishlist = async () => {
            try {
                const items = await getWishlistItems(user.id);
                setWishlistIds(new Set(items.map((item: any) => item.product_id)));
            } catch (error) {
                console.error('Failed to fetch wishlist', error);
            }
        };

        fetchWishlist();
    }, [user]);

    const toggleWishlist = async (productId: string) => {
        if (!user) {
            alert('Please login to add to wishlist');
            return;
        }

        // Optimistic update
        const newIds = new Set(wishlistIds);
        const isAdded = newIds.has(productId);

        if (isAdded) {
            newIds.delete(productId);
        } else {
            newIds.add(productId);
        }
        setWishlistIds(newIds);

        try {
            if (isAdded) {
                await removeFromWishlist(user.id, productId);
            } else {
                await addToWishlist(user.id, productId);
            }
        } catch (error) {
            console.error('Failed to update wishlist', error);
            // Revert on error
            if (isAdded) {
                newIds.add(productId);
            } else {
                newIds.delete(productId);
            }
            setWishlistIds(new Set(newIds));
        }
    };

    return (
        <WishlistContext.Provider value={{ wishlistIds, toggleWishlist, loading }}>
            {children}
        </WishlistContext.Provider>
    );
}

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};
