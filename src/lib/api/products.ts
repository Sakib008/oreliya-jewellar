import { supabase } from '@/lib/supabase';

export type Product = {
    id: string;
    name: string;
    price: number;
    original_price: number | null;
    image: string;
    category: string;
    metal_type: string;
    gemstone: string | null;
    is_new: boolean;
    is_bestseller: boolean;
};

export type FilterOptions = {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    metalType?: string;
    gemstone?: string;
    sort?: string;
    page?: number;
};

const ITEMS_PER_PAGE = 12;

export async function getProducts(options: FilterOptions) {
    let query = supabase.from('products').select('*', { count: 'exact' });

    // Filters
    if (options.category && options.category !== 'All') {
        query = query.eq('category', options.category.toLowerCase());
    }

    if (options.minPrice !== undefined) {
        query = query.gte('price', options.minPrice);
    }

    if (options.maxPrice !== undefined) {
        query = query.lte('price', options.maxPrice);
    }

    if (options.metalType) {
        query = query.eq('metal_type', options.metalType.toLowerCase().replace(' ', '-'));
    }

    if (options.gemstone && options.gemstone !== 'None') {
        query = query.eq('gemstone', options.gemstone.toLowerCase());
    }

    // Sorting
    switch (options.sort) {
        case 'Price: Low to High':
            query = query.order('price', { ascending: true });
            break;
        case 'Price: High to Low':
            query = query.order('price', { ascending: false });
            break;
        case 'Newest':
            query = query.order('created_at', { ascending: false });
            break;
        default:
            query = query.order('is_bestseller', { ascending: false }); // Default: Featured/Best Sellers
    }

    // Pagination
    const page = options.page || 1;
    const from = (page - 1) * ITEMS_PER_PAGE;
    const to = from + ITEMS_PER_PAGE - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) {
        console.error('Error fetching products:', error);
        return { products: [], count: 0 };
    }

    return { products: data as Product[], count: count || 0 };
}
