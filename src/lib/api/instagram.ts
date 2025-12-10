export type InstagramPost = {
    id: string;
    caption: string;
    media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
    media_url: string;
    permalink: string;
    thumbnail_url?: string;
    timestamp: string;
};

export async function getInstagramPosts(): Promise<InstagramPost[]> {
    const accessToken = process.env.NEXT_PUBLIC_INSTAGRAM_ACCESS_TOKEN;

    if (!accessToken) {
        console.warn('Instagram Access Token is missing.');
        return [];
    }

    try {
        const url = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&access_token=${accessToken}&limit=8`;

        const response = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour

        if (!response.ok) {
            const error = await response.json();
            console.error('Error fetching Instagram posts:', error);
            return [];
        }

        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error('Failed to fetch Instagram posts:', error);
        return [];
    }
}
