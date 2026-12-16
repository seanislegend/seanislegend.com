import {withBotId} from 'botid/next/config';
import type {NextConfig} from 'next';
import {SHOP_URL} from '@/utils/config';
import {fetchAllTagsUncached} from '@/utils/contentful';

// https://nextjs.org/docs/advanced-features/security-headers
const securityHeaders = [
    {key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload'},
    {key: 'X-Content-Type-Options', value: 'nosniff'},
    {key: 'X-Frame-Options', value: 'DENY'},
    {key: 'X-XSS-Protection', value: '1; mode=block'},
    {
        key: 'Content-Security-Policy',
        value: "default-src 'self'; img-src 'self' data: https://images.ctfassets.net; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self' https://vitals.vercel-insights.com; frame-ancestors https://app.contentful.com"
    }
];

const nextConfig: NextConfig = {
    cacheComponents: true,
    async headers() {
        return [{source: '/:path*', headers: securityHeaders}];
    },
    async rewrites() {
        return {
            beforeFiles: [
                {
                    source: '/images/photos/:path*',
                    destination: 'https://images.ctfassets.net/:path*'
                },
                {source: '/', destination: '/home'}
            ],
            afterFiles: [],
            fallback: []
        };
    },
    async redirects() {
        const redirects = [
            {source: '/privacy-policy', destination: '/privacy', permanent: true},
            {source: '/collections', destination: '/commercial', permanent: true},
            {source: '/shop', destination: SHOP_URL, permanent: false},
            {
                source: '/exhibitions',
                destination: '/exhibitions/a-beers-place-the-kings-arms',
                permanent: false
            },
            {source: '/home', destination: '/', permanent: true},
            {
                source: '/about-town/:slug*',
                destination: '/london-street-photography',
                permanent: true
            },
            {source: '/adnams-signifier/:slug*', destination: '/adnams', permanent: true},
            {source: '/adnams/:slug*', destination: '/adnams-brewery-southwold', permanent: true},
            {
                source: '/fish-and-chips/:slug*',
                destination: '/london-street-photography/fish-and-chips',
                permanent: true
            },
            {
                source: '/gbh-b-roll/:slug*',
                destination: '/good-beer-hunting-b-roll',
                permanent: true
            },
            {
                source: '/hukins-hops/:slug*',
                destination: '/hukins-hops-annual-hop-harvest',
                permanent: true
            },
            {source: '/iceland/:slug*', destination: '/iceland-on-film', permanent: true},
            {source: '/india/:slug*', destination: '/travelling-across-india', permanent: true},
            {source: '/jw-lees-unrated/:slug*', destination: '/jw-lees', permanent: true},
            {source: '/jw-lees/:slug*', destination: '/jw-lees-harvest-ale', permanent: true},
            {
                source: '/tynt-meadow/:slug*',
                destination: '/tynt-meadow-trappist-ale',
                permanent: true
            },
            {
                source: '/uppers-and-downers/:slug*',
                destination: '/uppers-and-downers-coffee-and-beer-festival',
                permanent: true
            },
            {
                source: '/community-and-craft-beer-in-hebden-bridge/:slug*',
                destination: '/hebden-bridge-craft-beer',
                permanent: true
            },
            {
                source: '/the-sutton-arms-pub-clerkenwell/:slug*',
                destination: '/sutton-arms-pub-clerkenwell',
                permanent: true
            },
            {
                source: '/woodshedding-high-low-pressure-stout/:slug*',
                destination: '/woodshedding-hi-low-stout',
                permanent: true
            }
        ];

        const tags = await fetchAllTagsUncached();

        if (tags.length > 0) {
            tags.forEach(tag => {
                // old tag page redirect
                redirects.push({
                    source: `/tags/${tag.slug}`,
                    destination: `/${tag.slug}-photography`,
                    permanent: true
                });
                // new short redirect
                redirects.push({
                    source: `/${tag.slug}`,
                    destination: `/${tag.slug}-photography`,
                    permanent: true
                });
            });
        }

        return redirects;
    },
    experimental: {
        agentUpgrade: 'security',
        serverComponentsHmrCache: true,
        turbopackFileSystemCacheForDev: true
    },
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 31536000, // 1 year
        qualities: [80],
        remotePatterns: [
            {protocol: 'https', hostname: 'images.ctfassets.net'},
            {protocol: 'https', hostname: 'downloads.ctfassets.net'}
        ]
    },
    reactCompiler: true,
    reactStrictMode: true
};

export default withBotId(nextConfig);
