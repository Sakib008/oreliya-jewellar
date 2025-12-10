import { Suspense } from 'react';
import FilterSidebar from '@/components/shop/FilterSidebar';
import ShopContent from '@/components/shop/ShopContent';
import styles from './page.module.css';
import { getProducts } from '@/lib/api/products';

export default async function ShopPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;

    const category = typeof params.category === 'string' ? params.category : undefined;
    const minPrice = typeof params.minPrice === 'string' ? Number(params.minPrice) : undefined;
    const maxPrice = typeof params.maxPrice === 'string' ? Number(params.maxPrice) : undefined;
    const metalType = typeof params.metalType === 'string' ? params.metalType : undefined;
    const gemstone = typeof params.gemstone === 'string' ? params.gemstone : undefined;
    const sort = typeof params.sort === 'string' ? params.sort : 'Featured';
    const page = typeof params.page === 'string' ? Number(params.page) : 1;

    const { products, count } = await getProducts({
        category,
        minPrice,
        maxPrice,
        metalType,
        gemstone,
        sort,
        page,
    });

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.pageHeader}>
                    <div>
                        <h1 className={styles.pageTitle}>Shop All Jewelry</h1>
                        <p className={styles.breadcrumb}>Home &gt; Shop {category ? `> ${category}` : ''}</p>
                    </div>
                </div>

                <div className={styles.content}>
                    <FilterSidebar />

                    <Suspense fallback={<div>Loading products...</div>}>
                        <ShopContent products={products} currentSort={sort} />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
